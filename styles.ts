import { StyleSheet } from 'react-native';
import { TILE_SIZE } from './functions';
// ==================================
// デザイン設定
// ==================================

export const styles = StyleSheet.create({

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