# Installation du module dans le Cockpit local : sudo make install
DEST ?= /usr/share/cockpit/cockpit-box

install:
	install -d $(DEST)
	install -m 0644 manifest.json index.html index.js $(DEST)/

uninstall:
	rm -rf $(DEST)

.PHONY: install uninstall
