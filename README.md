# Portfólio — Wellison Oliveira (Manno)

Site pessoal estático (HTML/CSS/JavaScript, sem build), publicado em
**https://mannowell.github.io/Portifolio/** a partir deste repositório.
É instalável como PWA (`manifest.webmanifest` + `sw.js`).

Apresenta trajetória, skills e projetos reais: automação com IA e n8n,
Python/Docker, suporte técnico/helpdesk e apps web publicados
(Canivete Suíço, Cardápio, Cinéfilo, Filmes e CastraPet, na Vercel).

## Stack

- HTML5 semântico, CSS3 (Flexbox/Grid), JavaScript ES6+ vanilla
- Font Awesome e Google Fonts via CDN (sem AOS — não é usado)
- Estatísticas do GitHub via API pública (`api.github.com/users/mannowell`);
  se a API falhar, a página mostra "—", nunca números inventados
- Formulário de contacto via StaticForms (chave pública de formulário no
  HTML, com honeypot anti-spam); alternativas diretas: email e WhatsApp

## Correr localmente

```bash
python3 -m http.server 8000
# abrir http://localhost:8000
```

## Testes

```bash
python3 -m unittest discover -s tests -v
```

Verificam: referências locais existentes, âncoras internas válidas,
`rel="noopener noreferrer"` em links `target="_blank"`, manifesto PWA
válido e ausência do número de telefone antigo.

## Contactos

- Email: wellison.nascimento@hotmail.com
- WhatsApp: [+351 912 975 305](https://wa.me/351912975305)
- LinkedIn: [wellison-nascimento](https://www.linkedin.com/in/wellison-nascimento-79ba6b65/)
- GitHub: [mannowell](https://github.com/mannowell)

## Licença

Código sob licença MIT (ver `LICENSE`). Conteúdo pessoal (fotografias, CV e
texto biográfico) é propriedade de Wellison Oliveira.
