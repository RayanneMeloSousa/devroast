# Especificação: Editor com Syntax Highlight

## 1. Análise do Ray-so

O ray.so (Raycast) é uma ferramenta para criar imagens de código bonito. Eles usam:
- **Shiki** como biblioteca de syntax highlighting (engine TextMate/VS Code)
- Renderização server-side para performance
- Temas customizáveis estilo VS Code

## 2. Comparação de Bibliotecas

| Biblioteca | Auto-detect | Qualidade | Tamanho | Uso no projeto |
|------------|-------------|-----------|---------|----------------|
| **Shiki** | ❌ Não | ⭐⭐⭐ Excelente | ~280KB | ✅ Já usado (CodeBlock) |
| **highlight.js** | ✅ Sim | ⭐⭐ Bom | ~15KB | ❌ Não |
| **Prism** | ❌ Não | ⭐⭐ Bom | ~5KB | ❌ Não |

### Shiki
- ✅ Mesma qualidade do VS Code (TextMate grammars)
- ✅ Server-side rendering (sem JS cliente)
- ✅ Suporta transformers (line highlight, diff, focus)
- ❌ Sem detecção automática de linguagem

### highlight.js
- ✅ Auto-detecção de linguagem nativa
- ❌ Qualidade inferior ao Shiki
- ❌ Requer JS no cliente

## 3. Solução Proposta

### Abordagem Híbrida: highlight.js (detecção) + Shiki (render)

**Fluxo:**
1. Usuário cola código no editor
2. Usar `highlight.js` para detectar automaticamente a linguagem
3. Usar `Shiki` para renderizar com syntax highlight
4. Oferecer seletor manual como fallback/override

### Alternativa: Apenas Seleção Manual
- Mostrar seletor de linguagem sempre
- Usuário seleciona manualmente (mais confiável)
- Simpler implementação

---

## 4. To-dos para Implementação

- [ ] **Avaliar abordagem**: Auto-detect vs seleção manual
- [ ] **Instalar dependências**: highlight.js (se auto-detect)
- [ ] **Criar componente de detecção**: Função para detectar linguagem
- [ ] **Atualizar CodeEditor**: Adicionar área de preview com highlight
- [ ] **Adicionar seletor de linguagem**: Dropdown no header do editor
- [ ] **Integrar detecção automática**: Hook para detectar linguagem ao colar
- [ ] **Estilização**: Aplicar tema Shiki (vesper ou outro)
- [ ] **Testes**: Verificar detecção para linguagens comuns

---

## 5. Requisitos do Usuário

- ✅ Auto-detecção de linguagem ao colar código
- ✅ Editor editável com highlight em tempo real
- ✅ Highlight ao colar código
- ✅ Seleção manual como fallback/override

## 6. Arquitetura Técnica

### Abordagem: Overlay (textarea + pre/code)

```
┌─────────────────────────────┐
│  Container (relative)       │
│  ┌───────────────────────┐  │
│  │ pre/code (highlight) │  │ ← Background layer (highlighted)
│  │ (position absolute)  │  │
│  └───────────────────────┘  │
│  ┌───────────────────────┐  │
│  │ textarea (editable)   │  │ ← Foreground layer (transparent text)
│  │ (position absolute)  │  │   Same font, size, line-height
│  │                      │  │   Text color: transparent
│  │                      │  │   Caret: visible (colored)
│  └───────────────────────┘  │
└─────────────────────────────┘
```

### Stack Confirmado
- **Shiki**: Syntax highlighting (já instalado)
- **highlight.js**: Auto-detecção de linguagem
- **Composição de componentes**: Padrão do projeto

### Fluxo
1. Usuário digita/cola no textarea
2. Atualizar estado com o código
3. Detectar linguagem (highlight.js) se auto-detect ativo
4. RenderizarShiki com linguagem detectada
5. Mostrar linguagem detectada no header (com opção de alterar)

---

## 7. To-dos Atualizados

- [ ] **Instalar highlight.js**: `npm install highlight.js` (para auto-detecção)
- [ ] **Criar utilitário de detecção**: Função `detectLanguage(code): string`
- [ ] **Criar CodeEditorHighlight**: Componente de preview com Shiki
- [ ] **Atualizar CodeEditor**: Composed com textarea + highlight overlay
- [ ] **Adicionar seletor de linguagem**: Dropdown manual no header
- [ ] **Integrar auto-detecção**: Detectar ao colar (onPaste)
- [ ] **Sincronizar scroll**: Scroll do textarea com scroll do highlight
- [ ] **Estilização**: Tema Shiki (vesper), fontes, cores
- [ ] **Testes**: Detecção para linguagens comuns (JS, TS, Python, etc.)

---

## 8. Dependências

```json
{
  "dependencies": {
    "shiki": "^4.0.2",  // Já instalado ✓
    "highlight.js": "^11.x"  // Precisa instalar
  }
}
```

### Top 10 linguagens para auto-detecção
- JavaScript
- TypeScript
- Python
- Go
- Rust
- Java
- C#
- HTML
- CSS
- SQL

> Instalar apenas essas reduz o bundle significativamente.
