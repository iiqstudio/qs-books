class Utils {
  static devMode() {
    return __DEV__;
  }
  static error(error, message) {
    // TODO: errors handler
    //Events.create('Error', {error: error, message: message});
    // log('Error: ' + message, error);
  }

  static formatPhone(_phone) {
    if (!_phone) return '';
    let clean = Utils.cleanPhone(_phone);

    let phone = '+7';
    if (clean.length > 0) {
      phone += ' ' + clean.substr(0, 3);
      clean = clean.substr(3);
    }
    if (clean.length > 0) {
      phone += ' ' + clean.substr(0, 3);
      clean = clean.substr(3);
    }
    if (clean.length > 0) {
      phone += '-' + clean.substr(0, 2);
      clean = clean.substr(2);
    }
    if (clean.length > 0) {
      phone += '-' + clean.substr(0, 2);
      clean = clean.substr(2);
    }
    return phone;
  }

  static cleanPhone(phone) {
    let clean = phone.trim().replace(/[^+0-9]/g, '');
    if (clean.substr(0, 1) === '8') clean = clean.substr(1);
    else if (clean.substr(0, 1) === '7') clean = clean.substr(1);
    else if (clean.substr(0, 2) === '+7') clean = clean.substr(2);
    else if (clean.substr(0, 1) === '+') clean = clean.substr(1);
    return clean;
  }

  static isCorrectPhone(input) {
    return input && input.length === Utils.formatPhone('9253241135').length;
  }

  static getHereFromDatestring(date) {
    // 13:45 today // 13:45 yesterday // 13:45 07.01
    const nowDate = new Date();

    let h = date.getHours();
    if (h < 10) {
      h = '0' + h;
    }
    let min = date.getMinutes();
    if (min < 10) {
      min = '0' + min;
    }
    const time = h + ':' + min;

    let d = date.getDate();
    if (d < 10) {
      d = '0' + d;
    }
    let m = date.getMonth();
    if (m < 10) {
      m = '0' + m;
    }
    let when = d + '.' + m;

    if (
      nowDate.getDate() === date.getDate() &&
      nowDate.getMonth() === date.getMonth() &&
      nowDate.getFullYear() === date.getFullYear()
    ) {
      when = 'today'; //localum().Today
    } else {
      // yesterday day
      nowDate.setDate(nowDate.getDate() - 1);
      if (
        nowDate.getDate() === date.getDate() &&
        nowDate.getMonth() === date.getMonth() &&
        nowDate.getFullYear() === date.getFullYear()
      ) {
        when = 'yesterday'; //localum().Yesterday
      }
    }
    return time + ' ' + when;
  }

  static degreesToRadians(degrees) {
    return (degrees * Math.PI) / 180;
  }

  static distanceInKmBetweenEarthCoordinates(coords1, coords2) {
    const earthRadiusKm = 6371;

    const dLat = Utils.degreesToRadians(coords2.latitude - coords1.latitude);
    const dLon = Utils.degreesToRadians(coords2.longitude - coords1.longitude);

    const lat1 = Utils.degreesToRadians(coords1.latitude);
    const lat2 = Utils.degreesToRadians(coords2.latitude);

    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.sin(dLon / 2) * Math.sin(dLon / 2) * Math.cos(lat1) * Math.cos(lat2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    const d = earthRadiusKm * c;
    return d.toFixed(d >= 100 ? 0 : 2);
  }

  static nop = () => {};
}

export default Utils;
