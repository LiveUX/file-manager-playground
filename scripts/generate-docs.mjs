import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

const DOCS = {
    en: { title: 'LiveUX FileManager — Pure HTML Static Demo (GitHub Pages)', intro: 'Run the full LiveUX FileManager playground directly in the browser with zero server/backend using IndexedDB persistence.', run: 'Local Preview', deploy: 'GitHub Pages Deployment', deployNote: 'Enable **Settings → Pages → GitHub Actions** and push to `main`.' },
    tr: { title: 'LiveUX FileManager — Saf HTML Statik Demo (GitHub Pages)', intro: 'Sunucu veya arka uç gerektirmeden IndexedDB kalıcılığıyla tüm LiveUX FileManager özelliklerini doğrudan tarayıcıda deneyimleyin.', run: 'Yerel Önizleme', deploy: 'GitHub Pages Yayını', deployNote: '**Settings → Pages → GitHub Actions** ayarını açıp `main` dalına gönderin.' },
    fr: { title: 'LiveUX FileManager — Démo HTML Statique (GitHub Pages)', intro: 'Exécutez toute la démonstration LiveUX FileManager dans le navigateur sans serveur grâce à IndexedDB.', run: 'Aperçu local', deploy: 'Déploiement GitHub Pages', deployNote: 'Activez **Settings → Pages → GitHub Actions** et poussez sur `main`.' },
    de: { title: 'LiveUX FileManager — Reine HTML-Demo (GitHub Pages)', intro: 'Testen Sie den vollständigen LiveUX FileManager direkt im Browser ohne Backend mit IndexedDB-Speicherung.', run: 'Lokale Vorschau', deploy: 'GitHub Pages Deployment', deployNote: 'Aktivieren Sie **Settings → Pages → GitHub Actions** und pushen Sie auf `main`.' },
    es: { title: 'LiveUX FileManager — Demo HTML Estática (GitHub Pages)', intro: 'Prueba el gestor completo LiveUX FileManager directamente en el navegador sin servidor usando IndexedDB.', run: 'Vista previa local', deploy: 'Despliegue en GitHub Pages', deployNote: 'Activa **Settings → Pages → GitHub Actions** y haz push a `main`.' },
    ar: { title: 'LiveUX FileManager — عرض HTML ثابت (GitHub Pages)', intro: 'جرّب مدير الملفات LiveUX FileManager بالكامل داخل المتصفح بدون خادم خلفي عبر IndexedDB.', run: 'معاينة محلية', deploy: 'النشر على GitHub Pages', deployNote: 'فعّل **Settings → Pages → GitHub Actions** وادفع التغييرات إلى `main`.' },
    it: { title: 'LiveUX FileManager — Demo HTML Statica (GitHub Pages)', intro: 'Prova LiveUX FileManager direttamente nel browser senza backend grazie alla persistenza IndexedDB.', run: 'Anteprima locale', deploy: 'Deploy su GitHub Pages', deployNote: 'Attiva **Settings → Pages → GitHub Actions** e fai push su `main`.' },
    pt: { title: 'LiveUX FileManager — Demo HTML Estática (GitHub Pages)', intro: 'Experimente o LiveUX FileManager completo direto no navegador sem servidor usando IndexedDB.', run: 'Pré-visualização local', deploy: 'Publicação no GitHub Pages', deployNote: 'Ative **Settings → Pages → GitHub Actions** e envie para `main`.' },
    nl: { title: 'LiveUX FileManager — Pure HTML Statische Demo (GitHub Pages)', intro: 'Test de volledige LiveUX FileManager direct in de browser zonder backend met IndexedDB-opslag.', run: 'Lokale weergave', deploy: 'GitHub Pages publicatie', deployNote: 'Schakel **Settings → Pages → GitHub Actions** in en push naar `main`.' },
    pl: { title: 'LiveUX FileManager — Statyczne Demo HTML (GitHub Pages)', intro: 'Przetestuj pełny LiveUX FileManager w przeglądarce bez serwera dzięki zapisowi w IndexedDB.', run: 'Podgląd lokalny', deploy: 'Publikacja na GitHub Pages', deployNote: 'Włącz **Settings → Pages → GitHub Actions** i wypchnij kod na gałąź `main`.' },
    ja: { title: 'LiveUX FileManager — 純粋 HTML 静的デモ (GitHub Pages)', intro: 'サーバー不要・IndexedDB 永続化で LiveUX FileManager の全機能をブラウザだけで体験できます。', run: 'ローカルプレビュー', deploy: 'GitHub Pages へのデプロイ', deployNote: '**Settings → Pages → GitHub Actions** を有効にして `main` にプッシュします。' },
    zh_CN: { title: 'LiveUX FileManager — 纯 HTML 静态演示 (GitHub Pages)', intro: '无需任何后端服务器，直接通过浏览器 IndexedDB 持久化体验完整的 LiveUX FileManager 功能。', run: '本地预览', deploy: '部署到 GitHub Pages', deployNote: '启用 **Settings → Pages → GitHub Actions** 并推送到 `main` 分支即可自动部署。' },
};

for (const [locale, d] of Object.entries(DOCS)) {
    const dir = path.join(ROOT, 'docs', locale);
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(
        path.join(dir, 'README.md'),
        `# ${d.title}\n\n${d.intro}\n\n## ${d.run}\n\n\`\`\`bash\nnpx serve .\n# or: php -S 127.0.0.1:8088\n\`\`\`\n\n## ${d.deploy}\n\n${d.deployNote}\n`,
        'utf8',
    );
}
console.log(`Generated static demo docs for ${Object.keys(DOCS).length} locales.`);
