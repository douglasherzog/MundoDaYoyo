#!/bin/bash
# Mundo da Yoyo - instala o botao "Fechar Mundo da Yoyo" e o icone para abrir de novo.
# Rodar no notebook da Yoyo, no Terminal:
#   curl -sL https://raw.githubusercontent.com/douglasherzog/MundoDaYoyo/main/os-setup/instalar-fechar-yoyo.sh | sudo bash

set -e
USUARIO="yoyo"
REPO_RAW="https://raw.githubusercontent.com/douglasherzog/MundoDaYoyo/main/os-setup"
ARQUIVO_KIOSK="/usr/local/bin/mundodayoyo-kiosk.sh"

if [ "$(id -u)" -ne 0 ]; then
    echo "Rode com sudo (o comando acima ja tem)."
    exit 1
fi

echo "1/3 Atualizando o servidor do painel dos pais..."
curl -fsSL "$REPO_RAW/admin-server.py" -o /usr/local/bin/mundodayoyo-admin-server.py
chmod +x /usr/local/bin/mundodayoyo-admin-server.py
systemctl restart mundodayoyo-admin.service

echo "2/3 Criando o icone 'Mundo da Yoyo' no menu..."
cat > /usr/share/applications/mundodayoyo.desktop <<DESK
[Desktop Entry]
Type=Application
Name=Mundo da Yoyo
Comment=Abrir os jogos da Yoyo
Exec=$ARQUIVO_KIOSK
Icon=applications-games
Terminal=false
Categories=Game;Education;
DESK
chmod 644 /usr/share/applications/mundodayoyo.desktop

echo "3/3 Colocando o icone na area de trabalho da Yoyo..."
PASTA_DESKTOP=$(sudo -u "$USUARIO" xdg-user-dir DESKTOP 2>/dev/null || echo "/home/$USUARIO/Desktop")
mkdir -p "$PASTA_DESKTOP"
cp /usr/share/applications/mundodayoyo.desktop "$PASTA_DESKTOP/mundodayoyo.desktop"
chown "$USUARIO:$USUARIO" "$PASTA_DESKTOP/mundodayoyo.desktop"
chmod +x "$PASTA_DESKTOP/mundodayoyo.desktop"
# Marca o icone como confiavel (sem aviso ao abrir)
sudo -u "$USUARIO" DBUS_SESSION_BUS_ADDRESS="unix:path=/run/user/$(id -u $USUARIO)/bus" \
    gio set "$PASTA_DESKTOP/mundodayoyo.desktop" metadata::trusted true 2>/dev/null || true

echo ""
echo "Pronto! Ctrl+Shift+A > 'Fechar Mundo da Yoyo' fecha o jogo."
echo "Para abrir de novo: dois cliques no icone 'Mundo da Yoyo' na area de trabalho."
