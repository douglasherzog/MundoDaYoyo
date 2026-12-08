#!/bin/bash
# Mundo da Yoyo - instala o painel dos pais (Ctrl+Shift+A): sair para o Linux,
# reiniciar, desligar, volume e terminal.
# Rodar no notebook da Yoyo, com um usuario administrador:
#   curl -fsSL https://raw.githubusercontent.com/douglasherzog/MundoDaYoyo/main/os-setup/instalar-painel-dos-pais.sh | sudo bash

set -e
REPO_RAW="https://raw.githubusercontent.com/douglasherzog/MundoDaYoyo/main/os-setup"

if [ "$(id -u)" -ne 0 ]; then
    echo "Rode com sudo."
    exit 1
fi

echo "1/2 Baixando o servidor do painel..."
curl -fsSL "$REPO_RAW/admin-server.py?v=$(date +%s)" -H "Cache-Control: no-cache" -o /usr/local/bin/mundodayoyo-admin-server.py
chmod 755 /usr/local/bin/mundodayoyo-admin-server.py

echo "2/2 Ligando o servico (inicia sozinho com o notebook)..."
cat > /etc/systemd/system/mundodayoyo-admin.service <<UNIT
[Unit]
Description=Mundo da Yoyo - painel dos pais
After=network.target

[Service]
Type=simple
ExecStart=/usr/bin/python3 /usr/local/bin/mundodayoyo-admin-server.py
Restart=always
RestartSec=5
User=root

[Install]
WantedBy=multi-user.target
UNIT
systemctl daemon-reload
systemctl enable mundodayoyo-admin.service >/dev/null 2>&1
systemctl restart mundodayoyo-admin.service
sleep 2
systemctl is-active mundodayoyo-admin.service

echo ""
echo "Pronto! No Mundo da Yoyo, Ctrl+Shift+A abre o painel dos pais."
