#!/usr/bin/env python3
"""
Grava com o Piper (voz pt_BR) cada frase de audio/tts/frases.txt
e escreve audio/tts/manifest.json (frase -> arquivo .mp3), que o tts.js usa.

Roda sozinho no robo do GitHub (.github/workflows/gerar-vozes.yml), mas tambem
funciona em qualquer Linux com: pip install piper-tts, sox e ffmpeg.

  python3 os-setup/gerar-vozes-piper.py --modelo pt_BR-faber-medium.onnx

So grava as frases novas: as que ja tem arquivo sao puladas.
Arquivos .mp3 que nenhuma frase usa mais sao apagados.
"""

import argparse
import hashlib
import json
import re
import subprocess
import sys
import tempfile
import wave
from pathlib import Path

try:
    from piper_tts import PiperVoice, SynthesisConfig
except ImportError:  # versoes antigas do pacote
    from piper import PiperVoice, SynthesisConfig

RAIZ = Path(__file__).resolve().parent.parent
PASTA = RAIZ / "audio" / "tts"

# ---------- Como a frase deve SOAR (a chave do manifest continua a mesma) ----------
LETRAS = {
    "a": "á", "b": "bê", "c": "cê", "d": "dê", "e": "é", "f": "éfe", "g": "gê",
    "h": "agá", "i": "i", "j": "jóta", "k": "cá", "l": "éle", "m": "ême",
    "n": "êne", "o": "ó", "p": "pê", "q": "quê", "r": "érre", "s": "ésse",
    "t": "tê", "u": "u", "v": "vê", "w": "dáblio", "x": "xis", "y": "ípsilon",
    "z": "zê", "ç": "cê cedilha",
}
NUM = ["zero", "uma", "duas", "três", "quatro", "cinco", "seis", "sete", "oito", "nove",
       "dez", "onze", "doze", "treze", "quatorze", "quinze", "dezesseis", "dezessete",
       "dezoito", "dezenove", "vinte"]
DEZENAS = {20: "vinte", 30: "trinta", 40: "quarenta", 50: "cinquenta"}


def minutos(m):
    masc = {1: "um", 2: "dois"}
    if m <= 20:
        return masc.get(m, NUM[m])
    d, u = (m // 10) * 10, m % 10
    if u == 0:
        return DEZENAS[d]
    return DEZENAS[d] + " e " + masc.get(u, NUM[u])


def hora_falada(h, m):
    if h == 12 and m == 0:
        return "meio-dia"
    hh = h if h <= 12 else h - 12
    nome = NUM[hh] if hh <= 20 else str(hh)
    if hh == 0:
        nome = "meia-noite"
    if m == 0:
        return nome + (" hora" if hh == 1 else " horas")
    if m == 30:
        return nome + " e meia"
    return nome + " e " + minutos(m)


def como_falar(frase):
    if len(frase) == 1 and frase.lower() in LETRAS:
        return LETRAS[frase.lower()]
    m = re.fullmatch(r"(\d{1,2}):(\d{2})", frase)
    if m:
        return hora_falada(int(m.group(1)), int(m.group(2)))
    return frase


# ---------- Gravacao ----------
def nome_arquivo(frase, voz, ajuste):
    chave = f"piper|{voz}|{ajuste}|{frase}"
    return hashlib.sha256(chave.encode("utf-8")).hexdigest()[:16] + ".mp3"


def gravar(voice, texto, destino, pitch, tempo, length_scale):
    with tempfile.TemporaryDirectory() as tmp:
        bruto = Path(tmp) / "bruto.wav"
        ajustado = Path(tmp) / "ajustado.wav"
        with wave.open(str(bruto), "wb") as wav:
            voice.synthesize_wav(texto, wav, SynthesisConfig(length_scale=length_scale))
        efeitos = []
        if pitch:
            efeitos += ["pitch", str(pitch)]
        if tempo and tempo != 1:
            efeitos += ["tempo", str(tempo)]
        # silencio curtinho no fim para a frase nunca parecer cortada
        subprocess.run(["sox", str(bruto), str(ajustado), *efeitos, "pad", "0.05", "0.15"],
                       check=True, capture_output=True)
        subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", str(ajustado),
                        "-ac", "1", "-ar", "22050", "-codec:a", "libmp3lame", "-b:a", "48k",
                        str(destino)], check=True)


def main():
    p = argparse.ArgumentParser()
    p.add_argument("--modelo", required=True, help="arquivo .onnx da voz Piper")
    p.add_argument("--pitch", type=int, default=300, help="centésimos de semitom (300 = 3 semitons acima)")
    p.add_argument("--tempo", type=float, default=1.05, help="velocidade (1.05 = 5%% mais rápido)")
    p.add_argument("--length-scale", type=float, default=1.0)
    p.add_argument("--frases", default=str(PASTA / "frases.txt"))
    p.add_argument("--saida", default=str(PASTA))
    p.add_argument("--sem-limpeza", action="store_true", help="não apaga mp3 antigos")
    a = p.parse_args()

    saida = Path(a.saida)
    saida.mkdir(parents=True, exist_ok=True)
    frases = [l.strip() for l in Path(a.frases).read_text(encoding="utf-8").splitlines() if l.strip()]
    voz = Path(a.modelo).stem
    ajuste = f"p{a.pitch}t{a.tempo}l{a.length_scale}"
    voice = PiperVoice.load(a.modelo)

    manifesto, novas = {}, 0
    for i, frase in enumerate(frases, 1):
        arq = nome_arquivo(frase, voz, ajuste)
        manifesto[frase] = arq
        destino = saida / arq
        if destino.exists() and destino.stat().st_size > 0:
            continue
        gravar(voice, como_falar(frase), destino, a.pitch, a.tempo, a.length_scale)
        novas += 1
        if novas % 100 == 0:
            print(f"  {i}/{len(frases)} ...", flush=True)

    removidos = 0
    if not a.sem_limpeza:
        usados = set(manifesto.values())
        for f in saida.glob("*.mp3"):
            if f.name not in usados:
                f.unlink()
                removidos += 1

    (saida / "manifest.json").write_text(
        json.dumps(manifesto, ensure_ascii=False, indent=1, sort_keys=True) + "\n", encoding="utf-8")
    print(f"Frases: {len(frases)} | gravadas agora: {novas} | antigas removidas: {removidos}")


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    main()
