from pathlib import Path
import re

root = Path(__file__).resolve().parents[1]
required = [
    "README.md",
    ".gitignore",
    "SECURITY.md",
    "docs/operacao.md",
    "docs/repositorios.md",
    "docs/publicacao-hostinger.md",
    "docs/manutencao.md",
    "modelos/briefing.md",
    "modelos/proposta-projeto.md",
    "modelos/proposta-manutencao.md",
    "templates/restaurantes/README.md",
    "templates/pousadas/README.md",
    "templates/barbearias/README.md",
    ".github/workflows/validacao.yml",
]

missing = [path for path in required if not (root / path).is_file()]
if missing:
    raise SystemExit("Arquivos obrigatórios ausentes: " + ", ".join(missing))

readme = (root / "README.md").read_text(encoding="utf-8")
for target in re.findall(r"\]\(([^)]+)\)", readme):
    path = target.split("#", 1)[0]
    if path and "://" not in path and not (root / path).exists():
        raise SystemExit(f"Link relativo inválido no README: {target}")

print("Estrutura e links do README conferidos.")
