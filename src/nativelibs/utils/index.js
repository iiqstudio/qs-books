'use strict';

import {NativeModules} from 'react-native';
import {RNUtils} from './RNUtils'
import {FabricUtils} from './FabricUtils'

const CommonUtils = RNUtils.Module(NativeModules.RnCommonUtils)
const FabricUtils = FabricUtils.Module(NativeModules.FabricUtils)

module.exports = {CommonUtils, FabricUtils}