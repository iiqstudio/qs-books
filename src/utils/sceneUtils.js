import {initialWindowMetrics} from 'react-native-safe-area-context';
import Design from '../config/design';

class SceneUtils {
  static getHeaderStyle() {
    return {
      height:
        Design.headerHeight +
        (initialWindowMetrics && initialWindowMetrics.insets
          ? initialWindowMetrics.insets.top
          : 0),
    };
  }
  static getSceneParams(name, conditions) {}
}

export default SceneUtils;
