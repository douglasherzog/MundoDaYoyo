#!/usr/bin/env python3
"""
Servidor admin local para o Mundo da Yoyo.
Permite desligar, reiniciar e ajustar o volume do sistema
via requisicoes vindas do navegador em modo quiosque.
"""

import json
import os
import subprocess
import sys
from http.server import BaseHTTPRequestHandler, HTTPServer

HOST = "127.0.0.1"
PORT = 8765
USUARIO_CRIANCA = "yoyo"

# So o Mundo da Yoyo pode mandar comandos (outro site aberto no Chrome nao pode desligar o notebook)
ORIGENS_PERMITIDAS = ("https://douglasherzog.github.io", "http://localhost", "http://127.0.0.1", "null")


def origem_permitida(origem):
    if not origem:
        return True  # chamada local sem navegador (ex.: curl no proprio notebook)
    return any(origem == o or origem.startswith(o + ":") for o in ORIGENS_PERMITIDAS)


def na_sessao_da_crianca(comando):
    """Roda um comando dentro da sessao grafica da Yoyo (tela, som)."""
    try:
        uid = subprocess.run(["id", "-u", USUARIO_CRIANCA], capture_output=True, text=True).stdout.strip()
    except Exception:
        uid = ""
    uid = uid or "1001"
    return (f"sudo -u {USUARIO_CRIANCA} env DISPLAY=:0 XAUTHORITY=/home/{USUARIO_CRIANCA}/.Xauthority "
            f"XDG_RUNTIME_DIR=/run/user/{uid} DBUS_SESSION_BUS_ADDRESS=unix:path=/run/user/{uid}/bus {comando}")


def executar(comando):
    try:
        resultado = subprocess.run(
            comando,
            shell=True,
            check=True,
            stdout=subprocess.PIPE,
            stderr=subprocess.PIPE,
            text=True
        )
        return {"status": "ok", "saida": resultado.stdout.strip()}
    except subprocess.CalledProcessError as erro:
        return {"status": "erro", "saida": erro.stderr.strip()}


class AdminHandler(BaseHTTPRequestHandler):
    def log_message(self, format, *args):
        pass

    def _responder(self, codigo, dados):
        self.send_response(codigo)
        self.send_header("Content-Type", "application/json")
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Methods", "POST, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type")
        self.send_header("Access-Control-Allow-Private-Network", "true")
        self.end_headers()
        self.wfile.write(json.dumps(dados).encode("utf-8"))

    def do_OPTIONS(self):
        self._responder(200, {})

    def do_POST(self):
        if not origem_permitida(self.headers.get("Origin")):
            self._responder(403, {"status": "erro", "mensagem": "origem nao permitida"})
            return
        if self.path not in ["/shutdown", "/reboot", "/volume", "/terminal", "/fechar"]:
            self._responder(404, {"status": "erro", "mensagem": "rota nao encontrada"})
            return

        tamanho = int(self.headers.get("Content-Length", 0))
        corpo = self.rfile.read(tamanho).decode("utf-8") if tamanho > 0 else "{}"

        try:
            dados = json.loads(corpo) if corpo else {}
        except json.JSONDecodeError:
            dados = {}

        if self.path == "/shutdown":
            resposta = executar("systemctl poweroff")
        elif self.path == "/reboot":
            resposta = executar("systemctl reboot")
        elif self.path == "/volume":
            try:
                nivel = max(0, min(100, int(dados.get("nivel", 70))))
            except (TypeError, ValueError):
                nivel = 70
            resposta = executar(na_sessao_da_crianca(f"pactl set-sink-volume @DEFAULT_SINK@ {nivel}%"))
        elif self.path == "/fechar":
            # Abre a tela do Mint para sair ou trocar de usuario (a mesma do Ctrl+Alt+S).
            resposta = executar("(" + na_sessao_da_crianca("xfce4-session-logout") + " >/dev/null 2>&1 &)")
        elif self.path == "/terminal":
            # Terminal na conta da Yoyo (sem poderes de administrador)
            resposta = executar("(" + na_sessao_da_crianca("xfce4-terminal || " + na_sessao_da_crianca("xterm")) + " >/dev/null 2>&1 &)")

        self._responder(200, resposta)


if __name__ == "__main__":
    servidor = HTTPServer((HOST, PORT), AdminHandler)
    print(f"Servidor admin do Mundo da Yoyo rodando em http://{HOST}:{PORT}")
    try:
        servidor.serve_forever()
    except KeyboardInterrupt:
        print("\nServidor admin encerrado.")
        sys.exit(0)
