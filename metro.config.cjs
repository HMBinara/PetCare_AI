const { getDefaultConfig } = require("expo/metro-config");

module.exports = () => {
  const config = getDefaultConfig(__dirname);
  const { withNativeWind } = require("nativewind/metro");
  return withNativeWind(config, { input: "./global.css" });
};
