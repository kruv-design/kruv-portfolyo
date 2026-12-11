# Kent (kentclub) — SEO işbirliği erişimi

Kent’in Claude ajanı yalnızca **branch + pull request** ile çalışır. **main’e doğrudan push yok**; merge her zaman Cahit / `kruv-design` onayındadır.

## İzin modeli

| Kent yapabilir | Kent yapamaz |
|----------------|--------------|
| Branch açmak, commit, PR açmak/güncellemek | `main`’e push, PR merge, branch protection değiştirmek |
| `kruv-portfolyo` reposu (Claude app ile sınırlı) | Diğer repolar, Vercel, Supabase secrets |

## İlk kurulum (Cahit — bir kez)

`gh` CLI yoksa adımların 2–3’ünü GitHub web arayüzünden yap.

### 1. Doğru hesap

- GitHub oturumu **`kruv-design`** (repo sahibi) olmalı.
- CLI: `gh auth status` → login `kruv-design`

### 2. Collaborator — `kentclub`, **Write**

```bash
gh api repos/kruv-design/kruv-portfolyo/collaborators/kentclub/permission --jq '{permission, role_name}'
```

Yoksa veya `read` ise (Cahit onayından sonra):

```bash
gh api -X PUT repos/kruv-design/kruv-portfolyo/collaborators/kentclub -f permission=push
```

Kent daveti kabul eder: https://github.com/notifications

**Web:** Repo → Settings → Collaborators → Add people → `kentclub` → Role **Write**.

### 3. Claude GitHub App (yalnızca bu repo)

Tarayıcı: https://github.com/apps/claude/installations/new

- Account: **kruv-design**
- Repository access: **Only select repositories** → **kruv-portfolyo**
- Install / Save

Doğrula: https://github.com/settings/installations → Claude → Configure → listede `kruv-portfolyo`.

### 4. `main` koruması (önerilir)

Repo → Settings → Branches → `main` → **Require a pull request before merging** (+ isteğe bağlı required reviewers).

Kontrol:

```bash
gh api repos/kruv-design/kruv-portfolyo/branches/main/protection 2>&1 | head -20
```

## Kent’e gönderilecek özet (kurulum sonrası)

> `kentclub` için `kruv-portfolyo` üzerinde write collaborator + Claude app sadece bu repo. Branch açıp PR gönder; merge ve production bizde.

## Erişimi kaldırma — «Kent kaldır»

Cahit veya ekiple «**kent kaldır**», «Kent erişimini kaldır» denince Cursor ajanı şunları yapar (sırayla, her adımı raporla):

### A. Collaborator kaldır

```bash
gh auth status
gh api user --jq .login   # kruv-design olmalı

gh api -X DELETE repos/kruv-design/kruv-portfolyo/collaborators/kentclub
gh api repos/kruv-design/kruv-portfolyo/collaborators/kentclub/permission 2>&1
# Beklenen: 404 / not a collaborator
```

`gh` yoksa: Repo → Settings → Collaborators → `kentclub` → Remove.

### B. Claude uygulamasından repoyu çıkar

Ajan tarayıcıyı açar; kullanıcı tıklar:

```bash
open "https://github.com/settings/installations"
```

Claude → **Configure** → **kruv-portfolyo** işaretini kaldır veya **Uninstall** (tüm repolardan kaldırır).

### C. Özet

- `kentclub` collaborator: kaldırıldı mı?
- Claude app: `kruv-portfolyo` listede yok mu?
- Açık PR’lar: isteğe bağlı listele (`gh pr list --author kentclub`), kapatma Cahit kararı.

**Not:** Eski branch’ler GitHub’da kalabilir; silmek opsiyonel.

## Tekrar açmak

Bu dosyadaki «İlk kurulum» bölümünü yeniden uygula.