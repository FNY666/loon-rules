// 白天大流量: Streaming/Emby 切 DediOne 不限量
$config.setSelectPolicy("📺 Streaming", "DediOne-美国-总不限量");
$config.setSelectPolicy("📽️ Emby", "DediOne-美国-总不限量");
$notification.post("Loon 白天模式", "Streaming/Emby 已切 DediOne 不限量", "");
$done({});
