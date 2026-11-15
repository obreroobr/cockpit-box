"""Worker des agents IA (squelette).

TODO: consommer la file Redis, appeler le modèle via une couche
d'abstraction (ex. LiteLLM), journaliser chaque exécution.
"""
import time


def main() -> None:
    while True:
        time.sleep(10)


if __name__ == "__main__":
    main()
