'use strict';
import { DeviceEventEmitter, NativeEventEmitter, Platform, NativeModules } from 'react-native'

const FabricUtils = {}
module.exports = FabricUtils

/**
 * Native module wrapper, giving it `listen` method (addListener wrapper)
 * @param NativeModule
 * @returns {*}
 * @constructor
 */

const Module = NativeModule => {
    let _timediff = 0
    const now = function () {
        if (!_timediff)
            return new Date()
        let d = new Date()
        d.setTime(d * 1 + _timediff)
        return d
    }
    let uniqidLastId = +now()
    const uniqid = prefix => prefix === undefined ? uniqidLastId++ : prefix + uniqidLastId++
    if (!NativeModule) {
        throw new Error('NATIVE_MODULE_FALSEY')
    }
    NativeModule._subscriptions = {}
    const emitter = Platform.OS === 'ios' ?
        new NativeEventEmitter(NativeModule) :
        DeviceEventEmitter
    NativeModule.listen = (name, fn) => {
        const id = uniqid()
        log('listen: ' + name + ' -> ' + id)
        const callback = (...args) => fn(...args)
        emitter.addListener(name, callback)
        NativeModule._subscriptions[name] = NativeModule._subscriptions[name] || {}
        NativeModule._subscriptions[name][id] = callback
        return () => {
            log('unlisten: ' + name + ' -> ' + id)
            DeviceEventEmitter.removeListener(name, callback)
            delete NativeModule._subscriptions[name][id]
        }
    }
    NativeModule.dispatch = (name, value) => {
        if (!NativeModule._subscriptions[name]) {
            log('No subscribers for', name)
            return
        }
        const handlers = Object.values(NativeModule._subscriptions[name])
        if (!handlers.length) {
            log('None subscribers for', name)
            return
        }
        handlers.forEach(handler => handler(value))
    }
    return NativeModule
}

const defaultViewWrapper = (View, name) => (
    class extends Block {
        getBlockName() {
            return name
        }
        renderBlock() {
            const { refer, ...props } = this.props
            return (
                <View ref={refer} {...props} />
            )
        }
    }
)


FabricUtils.Module = Module

if (NativeModules.FabricUtils) {
    const FabricUtils = Module(NativeModules.FabricUtils)
    FabricUtils.commonUtils = FabricUtils
    FabricUtils.listen('jslog', ({ tag, value }) => {
        log(tag, value)
    })
    setTimeout(() => {
        FabricUtils.loopback("native current time")
    }, 1000)
}
