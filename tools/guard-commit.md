# Git Commit Guard - Acordo de Aprovação

## Regra Obrigatória

Antes de **qualquer commit**, Devin deve:

1. **Pausar** a execução
2. **Mostrar** o `git status`
3. **Mostrar** o `git diff --staged`
4. **Aguardar** a mensagem explícita **"APROVADO"** do usuário

## Fluxo de Trabalho

```bash
# 1. Stage dos arquivos
git add [arquivos]

# 2. Mostrar status
git status

# 3. Mostrar diff staged
git diff --staged

# 4. AGUARDAR APROVAÇÃO DO USUÁRIO
# ⚠️ NÃO COMMITAR ATÉ RECEBER "APROVADO"

# 5. Após receber "APROVADO", então:
git commit -m "mensagem descritiva"
git push origin branch-name
```

## Propósito

Esta regra garante:

- **Revisão visual** de todas as mudanças antes do commit
- **Controle total** do usuário sobre o histórico do Git
- **Transparência** no processo de desenvolvimento
- **Prevenção** de commits indesejados ou incompletos

## Importante

- ✅ Sempre seguir este fluxo
- ✅ Não há exceções a esta regra
- ✅ Aplicável a todos os commits (initial, features, fixes, etc.)
- ❌ Nunca commitar sem aprovação explícita
- ❌ Nunca usar `git add .` (adicionar arquivos específicos)
