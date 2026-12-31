@echo off
chcp 65001 >nul
setlocal

set "NO_PAUSE="
if /i "%~1"=="--no-pause" set "NO_PAUSE=1"

set "DEPLOY_DIR=%~dp0"
if "%DEPLOY_DIR:~-1%"=="\" set "DEPLOY_DIR=%DEPLOY_DIR:~0,-1%"

pushd "%DEPLOY_DIR%"

echo ==================================================
echo [1/4] 优雅停止运维后台 insight 与入口服 portal...
echo ==================================================
docker compose stop -t 20 insight portal

echo ==================================================
echo [2/4] 优雅停止接入/大厅服 game1~2 与麻将房间服 room1~2...
echo ==================================================
docker compose stop -t 25 game1 game2 room1 room2

echo ==================================================
echo [3/4] 优雅停止中心协调服 center...
echo ==================================================
docker compose stop -t 20 center

echo ==================================================
echo [4/4] 停止基础设施 mongodb 与 etcd 并清理容器...
echo ==================================================
docker compose down

popd
echo ==================================================
echo SimpleGoActor 幼麟四川麻将 9 容器集群已按依赖逆序优雅停止！
echo ==================================================
echo.
if not defined NO_PAUSE pause
endlocal