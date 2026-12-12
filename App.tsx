// App.tsx
// styles.ts
// functions.ts

// ==================================
// ReactNativeのライブラリ
// ==================================

import React, { useState, useRef } from 'react';
import Sound from 'react-native-sound';

import {
  StatusBar,
  Text,
  View,
  Pressable,
  Image,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';

import { styles } from './styles';

// ==================================
// functions.ts / 自分のライブラリ
// ==================================

import {
  helloWorld,
  changeBgm,
  useBgm,
  movePlayer,
  TILE_SIZE,
  map,
} from './functions';

function App() {

  // Hello Worldを実行
  helloWorld();

  // ==================================
  // BGMの設定
  // ==================================

  // iPhoneの消音モードでもBGMを再生する
  Sound.setCategory('Playback');

  const bgm = useRef<Sound | null>(null);

  // ---------------------------------------
  // 各関数の実行タイミングを管理 / useEffect
  // ---------------------------------------

  // BGMの起動と終了を管理
  useBgm(bgm);

  // ==================================
  // 主人公の状態
  // ==================================

  // 主人公の位置を保存
  const [playerX, setPlayerX] = useState(4);
  const [playerY, setPlayerY] = useState(1);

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
  // 主人公の移動処理（中継）
  // 長い引数を渡す処理を、短い関数にまとめた
  // App.tsxの状態や関数をfunctions.tsに渡す中継関数だからここへ書いとく
  /* 目的は <Pressable
            style={styles.button}
            onPress={() => handleMovePlayer('up')}
          >
    handleMovePlayer('すべての引数を書かずに、ここを短く書きたかったから')
  */
  // ==================================
  // moveDirection　→ left,right,up,downいずれか
  // ボタンの handleMovePlayer('ここの値');
  const handleMovePlayer = (moveDirection: string) => {

    //functions.ts の movePlayer が実行
    movePlayer(
      moveDirection,        // 移動する方向 /left,right,up,downいずれか
      playerX,              // 主人公の現在のX座標
      playerY,              // 主人公の現在のY座標
      showEncounter,        // モンスターが出現しているか
      setDirection,         // 主人公の向きを変更する関数
      setWalkingFrame,      // 歩行アニメーションを変更する関数
      setPlayerX,           // 主人公のX座標を更新する関数
      setPlayerY,           // 主人公のY座標を更新する関数
      setShowEncounter,     // モンスターの出現状態を更新する関数
      bgm                   // BGMを保存しているref
    );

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
            onPress={() => handleMovePlayer('up')}
          >
            <Text style={styles.buttonText}>▲</Text>
          </Pressable>

          <View style={styles.middleButtons}>

            <Pressable
              style={styles.button}
              onPress={() => handleMovePlayer('left')}
            >
              <Text style={styles.buttonText}>◀</Text>
            </Pressable>

            <Pressable
              style={styles.button}
              onPress={() => handleMovePlayer('down')}
            >
              <Text style={styles.buttonText}>▼</Text>
            </Pressable>

            <Pressable
              style={styles.button}
              onPress={() => handleMovePlayer('right')}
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
                changeBgm(bgm, 'field.mp3');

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

export default App;