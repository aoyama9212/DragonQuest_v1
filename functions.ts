
// ==================================
// React Nativeのライブラリ
// ==================================
import Sound from 'react-native-sound';

import { useEffect, useRef } from 'react';

// ==================================
// マップの基本設定
// ==================================

// 1マスの大きさ
export const TILE_SIZE = 30;

// マップの横と縦のマス数
export const MAP_WIDTH = 8;
export const MAP_HEIGHT = 8;

// ==================================
// マップの配置データ
// ==================================

// 0 = 草原
// 1 = 岩
// 配列の外側が縦（Y座標）、内側が横（X座標）
export const map = [
  [0, 1, 1, 0, 0, 0, 1, 0],
  [0, 1, 1, 0, 0, 0, 1, 0],
  [0, 1, 1, 0, 0, 0, 1, 0],
  [0, 1, 1, 0, 1, 0, 0, 0],
  [0, 1, 1, 0, 1, 0, 0, 0],
  [0, 1, 0, 0, 1, 0, 0, 0],
  [0, 1, 0, 1, 0, 0, 0, 0],
  [0, 0, 0, 1, 0, 0, 0, 0],
];

/*-------------------------------------------------
 * Hello Worldをコンソールに表示
-------------------------------------------------*/
export const helloWorld = () => {

  console.log('Hello World');

};

/*-------------------------------------------------
 * BGMファイル名を取得する関数
 *
 * (bgm: any) => {
 * bgm → 引数の名前
 * : any → TypeScriptの型指定
 *        どんな種類の値でも受け取れる
-------------------------------------------------*/
export const getBgmFileName = (bgm: any) => {

  const filePath = bgm.current?._filename;

  const fileName = filePath?.split('/').pop();

  return fileName;
};

/*-------------------------------------------------
 * BGMを切り替える
-------------------------------------------------*/
export const changeBgm = (bgm: any, fileName: string) => {

  // 今のBGMを停止して解放
  if (bgm.current) {
    bgm.current.stop();
    bgm.current.release();
    bgm.current = null;
  }

  // 新しいBGMを読み込む
  const music = new Sound(
    fileName,
    Sound.MAIN_BUNDLE,
    (error) => {

      if (error) {
        return;
      }

      // 音量を40%にする
      music.setVolume(0.4);

      // 繰り返し再生
      music.setNumberOfLoops(-1);

      // 再生開始
      music.play();
    }
  );

  // 新しいBGMを保存
  bgm.current = music;

  // ファイル名を取得
  console.log('filename:' + getBgmFileName(bgm));
};

// ==================================
// BGM管理
// ==================================
export const useBgm = () => {

  // BGMの初期設定
  Sound.setCategory('Playback');

  // BGMを保持するref
  const bgm = useRef<Sound | null>(null);

  // 初回マウント時に実行
  useEffect(() => {

    changeBgm(bgm, 'field.mp3');

    // アンマウント時の後片付け
    return () => {
      if (bgm.current) {
        bgm.current.stop();
        bgm.current.release();
        bgm.current = null;
      }
    };

  }, []);
  // ★ これを追加！
  return bgm;
};

/*-------------------------------------------------
 * 主人公の移動処理
-------------------------------------------------*/
export const movePlayer = (
  moveDirection: string,
  playerX: number,
  playerY: number,
  showEncounter: boolean,
  setWalkingFrame: any,
  setPlayerX: any,
  setPlayerY: any,
  setShowEncounter: any,
  bgm: any
) => {

  /* モンスター出現中は移動しない
    * if → もし
    * showEncounter → 戦闘画面が表示中なら（state:true）
    * return → 関数を終了する
  */
  if (showEncounter) return;
  /*------------------------------------------------*/

  // 現在の位置をもとに移動先を計算
  let nextX = playerX;
  let nextY = playerY;

  if (moveDirection === 'up') nextY -= 1;
  if (moveDirection === 'down') nextY += 1;
  if (moveDirection === 'left') nextX -= 1;
  if (moveDirection === 'right') nextX += 1;

  // マップの範囲内に制限する
  // マスの指定は８こ。でもmax関数は開始0から指定だから0-7

  // 左端より左に行かないようにする
  nextX = Math.max(nextX, 0);

  // 右端より右に行かないようにする
  nextX = Math.min(nextX, MAP_WIDTH - 1);

  // 上端より上に行かないようにする
  nextY = Math.max(nextY, 0);

  // 下端より下に行かないようにする
  nextY = Math.min(nextY, MAP_HEIGHT - 1);

  /* ==================================
   * 移動先のマスを確認
  ==================================*/

  // 移動先の横1行分を取得
  const targetRow = map[nextY];

  console.log('★ 移動処理が実行された！');
  console.log('nextY:', nextY);
  console.log('nextX:', nextX);
  console.log('targetRow:', targetRow);

  // 行が存在しない場合は移動しない
  if (!targetRow) return;

  // 移動先に岩がある場合は移動しない
  if (targetRow[nextX] === 1) {
    return;
  }

  // 歩行アニメーションを切り替える
  setWalkingFrame((prev: number) => prev === 0 ? 1 : 0);

  // 計算した位置に移動
  setPlayerX(nextX);
  setPlayerY(nextY);

  // 10%の確率でスライムが出現
  if (Math.random() < 0.1) {
    setShowEncounter(true);

    // 戦闘BGMに切り替える
    changeBgm(bgm, 'battle.mp3');
  }

};
