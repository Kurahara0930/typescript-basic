type Post = {
 id: number;          // id
 title: string;       // タイトル
 body: string;        // 本文
 published: boolean;  // 公開済みかどうか
};

// 編集中の投稿データ
type EditingTask = Partial<Post>;
const editingTask: EditingTask = {
    title: '編集中データ',
    body: '編集中データテスト',
};

// 一覧表示用の投稿データ
type ListDisplayTask = Pick<Post, 'id' | 'title'>;
const listDisplayTask: ListDisplayTask = {
    id: 1,
    title: '一覧表示用データ',
};

// 公開済みの投稿データ
type PublicTask = Readonly<Post>;
const publicTask: PublicTask = {
    id: 2,
    title: '公開済みデータ',
    body: '公開済みデータテスト',
    published: true,
};

const tasks = [editingTask, listDisplayTask, publicTask];
for (const task of tasks) {
    if(task.title === '編集中データ') {
        console.log('----編集中の投稿データ----')
    } else if(task.title === '一覧表示用データ') {
        console.log('----一覧表示用の投稿データ----')
    } else if(task.title === '公開済みデータ') {
        console.log('----公開済みの投稿データ----')
    }
    console.log(task);
}



