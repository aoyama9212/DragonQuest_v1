
import React, { useState, useEffect, useRef } from 'react';
import Sound from 'react-native-sound';

import {
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  View,
  Pressable,
  Image,
} from 'react-native';

// ==================================
// マップの基本設定
// ==================================

// 1マスの大きさ
const TILE_SIZE = 30;

// マップの横と縦のマス数
const MAP_WIDTH = 8;
const MAP_HEIGHT = 8;

// ==================================
// マップの配置データ
// ==================================

// 0 = 草原
// 1 = 岩
// 配列の外側が縦（Y座標）、内側が横（X座標）
const map = [
  [0, 1, 1, 0, 0, 0, 1, 0],
  [0, 1, 1, 0, 1, 0, 1, 0],
  [0, 1, 1, 0, 1, 0, 1, 0],
  [0, 1, 1, 0, 1, 0, 1, 0],
  [0, 1, 1, 0, 1, 0, 1, 0],
  [0, 1, 0, 0, 1, 0, 1, 0],
  [0, 1, 0, 1, 0, 0, 1, 0],
  [0, 0, 0, 1, 0, 0, 0, 0],
];

function App() {

  // ==================================
  // BGMの設定
  // ==================================

  // iPhoneの消音モードでもBGMを再生する
  Sound.setCategory('Playback');

  // 再生中のBGMを保存
  const bgm = useRef<Sound | null>(null);

  // BGMを切り替える関数
  const changeBgm = (fileName: string) => {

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
          console.log('BGM読み込みエラー:', error);
          return;
        }
        console.log('BGM読み込み成功:', fileName);

        console.log('BGM再生開始:', fileName);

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
  };

  // アプリ起動時は草原BGMを再生
  useEffect(() => {

    changeBgm('field.mp3');

    // アプリ終了時にBGMを停止・解放
    return () => {
      if (bgm.current) {
        bgm.current.stop();
        bgm.current.release();
        bgm.current = null;
      }
    };

  }, []);

  // ==================================
  // 主人公の状態
  // ==================================

  // 主人公の位置を保存
  const [playerX, setPlayerX] = useState(0);
  const [playerY, setPlayerY] = useState(0);

  // 主人公の向き
  const [direction, setDirection] = useState('down');

  // 歩行アニメーション用
  const [walkingFrame, setWalkingFrame] = useState(0);

  // ==================================
  // モンスター出現の状態
  // ==================================

  // スライムが出現しているか
  // showEncounterの中身はsetShowEncounterの中身のtureかfalase
  const [showEncounter, setShowEncounter] = useState(false);

  // ==================================
  // 主人公の移動処理
  // ==================================

  // 主人公を移動させる関数
  const movePlayer = (moveDirection: string) => {

    // モンスター出現中は移動しない
    if (showEncounter) return;

    // 現在の位置をもとに移動先を計算
    let nextX = playerX;
    let nextY = playerY;

    if (moveDirection === 'up') nextY -= 1;
    if (moveDirection === 'down') nextY += 1;
    if (moveDirection === 'left') nextX -= 1;
    if (moveDirection === 'right') nextX += 1;

    // マップの範囲内に制限する
    // マスの指定は８こ。でもmax関数は開始0から指定だから0-7
    nextX = Math.max(0, Math.min(nextX, MAP_WIDTH - 1));
    nextY = Math.max(0, Math.min(nextY, MAP_HEIGHT - 1));

    /* ===============================================================================*/
    /* たまたま取得できなかったらエラーで止まるのを防いでる念のために書いておく処理----------------*/
    // 移動先の横1行分を取得
    const targetRow = map[nextY];

    console.log('★ 移動処理が実行された！');
    console.log('nextY:', nextY); // 移動先の Y座標（縦の位置）
    console.log('nextX:', nextX); // 移動先の X座標（横の位置）
    console.log('targetRow:', targetRow);

    // 行が存在しない場合は移動しない
    if (!targetRow) return;
    /* ===============================================================================*/

    // 座標の位置で配列の中身を見てる
    // 移動先に岩がある場合は移動しない
    // return で 現在実行中の関数（movePlayer）を終了する。
    // その下に書いてある移動処理は実行されない。
    if (targetRow[nextX] === 1) {
      return; //関数を終了
    }

    // 向きを変更
    setDirection(moveDirection);

    // 歩行アニメーションを切り替える
    setWalkingFrame(prev => prev === 0 ? 1 : 0);

    // 計算した位置に移動

    /*
      useStateは初期値を設定する（最初のレンダリング時）

      ------------------------------------------
      const [playerX, setPlayerX] = useState(0);
      const [playerY, setPlayerY] = useState(0);
      ------------------------------------------

      setPlayerX / setPlayerY でState（RAM上の値）を更新

      Stateが更新されると再レンダリングが発生し、
      新しい座標で主人公が表示される
    */
    setPlayerX(nextX);
    setPlayerY(nextY);

    // 10%の確率でスライムが出現
    if (Math.random() < 0.1) {
      setShowEncounter(true);

      // 戦闘BGMに切り替える
      changeBgm('battle.mp3');
    }
  };

  // ==================================
  // 画面表示
  // ==================================

  return (
    <SafeAreaView style={styles.container}>

      <StatusBar hidden />

      {/* ゲーム画面 */}
      <View style={styles.gameScreen}>

        {/* ドラクエ風の背景画像 */}
        <Image
          source={require('./assets/images/background.png')}
          style={styles.backgroundImage}
          resizeMode="stretch"
        />

        {/* タイトル */}
        <Text style={styles.title}>
          <Image
            source={require('./assets/images/title.png')}
            style={styles.titleImage}
            resizeMode="contain"
          />
        </Text>

        {/* 草原マップ */}
        <View style={styles.map}>

          {/* 草原画像 */}
          <Image
            source={require('./assets/images/grass.png')}
            style={styles.grass}
            resizeMode="stretch"
          />

          {/* 配列のデータを使ってマップを表示 */}
          {map.map((row, y) =>

            // 1行ずつ取り出す
            row.map((tile, x) => {

              // 岩の場合だけ表示する
              if (tile === 1) {
                return (
                  <View
                    key={`${x}-${y}`}
                    style={[
                      styles.rock,
                      {
                        left: x * TILE_SIZE,
                        top: y * TILE_SIZE,
                      },
                    ]}
                  >
                    <Image
                      source={require('./assets/images/rock.png')}
                      style={{ width: 30, height: 30 }}
                      resizeMode="contain"
                    />
                  </View>
                );
              }

              // 草原の場合は何も表示しない
              return null;
            })
          )}

          {/* 主人公 */}
          <View
            style={[
              styles.player,
              {
                left: playerX * TILE_SIZE + 0.5,
                top: playerY * TILE_SIZE,
              },
            ]}
          >

            {/* 画像の一部分だけを表示する */}
            <View style={styles.playerImageWindow}>

              <Image
                source={require('./assets/images/rpg_sprites.png')}
                resizeMode="stretch"
                style={[
                  styles.spriteSheet,
                  {
                    // X座標をずらして歩行コマを切り替える
                    left: -(125 + walkingFrame * 90) * 0.31,
                    top: -190 * 0.31,
                  },
                ]}
              />

            </View>

          </View>

        </View>

        {/* 現在の位置 */}
        <Text style={styles.position}>
          X: {playerX} / Y: {playerY}
        </Text>

        {/* 十字キー */}
        <View style={styles.controls}>

          <Pressable
            style={styles.button}
            onPress={() => movePlayer('up')}
          >
            <Text style={styles.buttonText}>▲</Text>
          </Pressable>

          <View style={styles.middleButtons}>

            <Pressable
              style={styles.button}
              onPress={() => movePlayer('left')}
            >
              <Text style={styles.buttonText}>◀</Text>
            </Pressable>

            <Pressable
              style={styles.button}
              onPress={() => movePlayer('down')}
            >
              <Text style={styles.buttonText}>▼</Text>
            </Pressable>

            <Pressable
              style={styles.button}
              onPress={() => movePlayer('right')}
            >
              <Text style={styles.buttonText}>▶</Text>
            </Pressable>

          </View>

        </View>

        {/* ================================== */}
        {/* モンスター出現画面 */}
        {/* ================================== */}

        {/* 

        {showEncounter && → if ($showEncounter):

        showEncounter が true → 括弧内を表示

        showEncounter が false → 何も表示しない

        */}
        {showEncounter && (

          <View style={styles.encounterScreen}>

            {/* 出現メッセージ */}
            <Text style={styles.encounterTitle}>
              スライムが あらわれた！
            </Text>

            {/* スライム画像 */}
            <Image
              source={require('./assets/images/monsters/slime.png')}
              style={styles.slimeImage}
              resizeMode="contain"
            />

            {/* にげるボタン */}
            <Pressable
              style={styles.escapeButton}
              onPress={() => {

                // 草原BGMに戻す
                changeBgm('field.mp3');

                // スライム画面を閉じる
                setShowEncounter(false);

              }}
            >
              <Text style={styles.escapeButtonText}>
                にげる
              </Text>
            </Pressable>

          </View>

        )}

      </View>

    </SafeAreaView>
  );
}

// ==================================
// デザイン設定
// ==================================

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#000000',
  },

  gameScreen: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'space-around',
    padding: 0,
  },

  backgroundImage: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
  },

  titleImage: {
    width: 300,
    height: 100,
    resizeMode: 'contain',
    marginTop: 25,
  },

  title: {
    paddingTop: 20,
  },

  map: {
    width: 255,
    height: 255,
    backgroundColor: '#398b38',
    borderWidth: 5,
    borderColor: '#ffffff',
    position: 'relative',
    overflow: 'hidden',
  },

  // 岩の表示設定
  rock: {
    position: 'absolute',
    width: TILE_SIZE,
    height: TILE_SIZE,
    alignItems: 'center',
    justifyContent: 'center',
    transform: [{ scaleX: 0.8 }, { scaleY: 1 }],
  },

  // 草原画像の表示設定
  grass: {
    position: 'absolute',
    left: 0,
    top: 0,
    width: 260,
    height: 260,
  },

  // 主人公の表示設定
  player: {
    position: 'absolute',
    width: 34,
    height: 34,
  },

  // 主人公を表示する窓
  playerImageWindow: {
    width: 30,
    height: 34,
    overflow: 'hidden',
    position: 'relative',
  },

  // 元画像全体
  spriteSheet: {
    position: 'absolute',
    width: 476.16,
    height: 317.44,
  },

  // 現在の位置
  position: {
    color: '#ffffff',
    fontSize: 16,
  },

  // 十字キー全体
  controls: {
    alignItems: 'center',
    gap: 8,
  },

  // 十字キーの左右中央
  middleButtons: {
    flexDirection: 'row',
    gap: 8,
  },

  // 十字キーのボタン
  button: {
    width: 65,
    height: 55,
    backgroundColor: '#555555',
    borderWidth: 3,
    borderColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
  },

  // 十字キーの文字
  buttonText: {
    color: '#ffffff',
    fontSize: 25,
    fontWeight: 'bold',
  },

  // ==================================
  // モンスター出現画面
  // ==================================

  encounterScreen: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 10,
    backgroundColor: '#17202dcc',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 25,
  },

  // 出現メッセージ
  encounterTitle: {
    color: '#ffffff',
    fontSize: 23,
    fontWeight: 'bold',
  },

  // スライム画像
  slimeImage: {
    width: 180,
    height: 180,
  },

  // にげるボタン
  escapeButton: {
    width: 180,
    height: 55,
    backgroundColor: '#333333',
    borderWidth: 3,
    borderColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
  },

  // にげるボタンの文字
  escapeButtonText: {
    color: '#ffffff',
    fontSize: 23,
    fontWeight: 'bold',
  },

});

export default App;
