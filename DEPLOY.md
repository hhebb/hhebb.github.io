# GitHub Pages 배포

사이트 주소는 [hhebb.github.io](https://hhebb.github.io/)입니다. 저장소가 비공개인 동안에는 배포 작업을 건너뜁니다.

## 최초 공개

1. 공개할 소스와 미디어, 커밋 이력을 확인합니다. GitHub Free에서는 [저장소 설정](https://github.com/hhebb/hhebb.github.io/settings)의 **Danger Zone → Change repository visibility**에서 **Public**으로 변경합니다. 이때부터 저장소 전체가 공개됩니다.
2. [Pages 설정](https://github.com/hhebb/hhebb.github.io/settings/pages)에서 **Build and deployment → Source → GitHub Actions**를 선택합니다.
3. 저장소 루트에서 아래 명령으로 배포 설정을 올립니다.

```sh
git add astro.config.mjs .github/workflows/deploy.yml DEPLOY.md
git commit -m "Configure GitHub Pages deployment"
git push origin main
```

비공개일 때 설정을 이미 올렸다면 3단계 대신 [배포 워크플로](https://github.com/hhebb/hhebb.github.io/actions/workflows/deploy.yml)에서 **Run workflow → main → Run workflow**를 선택합니다.

## 이후 업데이트

변경한 파일을 커밋하고 `git push origin main`을 실행합니다. [Actions](https://github.com/hhebb/hhebb.github.io/actions)에서 `build`와 `deploy`가 모두 성공하면 사이트를 확인합니다. `dist/`는 커밋하지 않습니다.
