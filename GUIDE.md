# ポートフォリオ 編集・公開マニュアル

このドキュメントでは、自分の情報への書き換え方法と、インターネットへの公開手順（GitHub + Vercel）を説明します。

## 1. コンテンツの編集（自分の情報にする）

以下のファイルを編集して、ダミーデータを自分の実績に書き換えてください。

### 基本情報・自己紹介
*   **ファイル**: `src/components/About.jsx`
*   **変更箇所**:
    *   `skills` 配列: 自分のスキルセットに変更（例: React, Python など）。
    *   `About` コンポーネント内の `<p>` タグ: 自己紹介文を自分の経歴や強みに書き換え。

### 作品紹介 (Projects)
*   **ファイル**: `src/components/Projects.jsx`
*   **変更箇所**:
    *   `projectsData` 配列: ここにあるオブジェクトが1つのカードになります。
        *   `title`: 作品名
        *   `description`: 短い説明文
        *   `tags`: 使用技術のタグ
        *   `link`: 実際の作品URLやGitHubのURL

### ヒーローセクション（トップ画面）
*   **ファイル**: `src/components/Hero.jsx`
*   **変更箇所**:
    *   `<h1>`: キャッチコピーなど。
    *   `<p>`: 短い自己紹介文。

### 連絡先 (Contact)
*   **ファイル**: `src/components/Contact.jsx`
*   **変更箇所**:
    *   メールアドレス表示部分 (`hello@example.com` の箇所)。
*   **注意**: フォームを実際に機能させるには、[Formspree](https://formspree.io/) などのサービスに登録し、`<form>` タグの `action` 属性に発行されたURLを設定する必要があります。
    ```jsx
    <form action="https://formspree.io/f/あなたのID" method="POST" ...>
    ```

---

## 2. インターネットへの公開 (デプロイ)

最も簡単で一般的な **GitHub** と **Vercel** を使った方法です。

### ステップ 1: GitHubにコードをアップロード
1.  [GitHub](https://github.com/) にログインし、新しいリポジトリを作成します（名前は `portfolio` など）。
2.  リポジトリ作成後の画面に表示されるコマンドを使って、このコードをプッシュします。
    ターミナルで以下を実行してください（URLは自分のものに変えてください）：
    ```bash
    git remote add origin https://github.com/あなたのユーザー名/リポジトリ名.git
    git branch -M main
    git push -u origin main
    ```

### ステップ 2: Vercel で公開
1.  [Vercel](https://vercel.com/) にアクセスし、GitHubアカウントでログインします。
2.  「Add New...」→「Project」をクリックします。
3.  先ほど作ったGitHubリポジトリ（`portfolio`）が表示されるので、「Import」を押します。
4.  設定画面になりますが、**そのままでOK**です。「Deploy」ボタンを押します。
5.  1分ほど待つと、花吹雪が舞って公開完了です！発行されたURLにアクセスしてみましょう。

これで、あなたのポートフォリオが世界中から見られるようになります。
