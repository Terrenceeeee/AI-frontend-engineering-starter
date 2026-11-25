# 实际开发中遇到问题

## Docker的配置

需要把docker/VPN的设置都做一些修改，而且还需要引入几个镜像
先检查docker是否连接：

```bash
docker version
docker compose version
```

而后检查基础项目是否连接

```bash
cd .....
Copy-Item .env.example .env
Copy-Item apps\api\.env.example apps\api\.env
Copy-Item apps\web\.env.example apps\web\.env

docker version  //验证docker是否初始化完成
docker compose version //检查（v2 版本，现在推荐的，已经集成进 docker 里）是否可用、输出版本号。
docker compose config //**确认配置没有写错，再启动容器**，避免直接 up 报错
docker compose up -d //根据 compose 配置拉镜像、创建并启动所有服务容器，放到后台跑
docker compose ps //查看当前目录下 compose 管理的容器状态：是否启动、端口映射、运行状态
```

出现错误就要及时排查，一般是在`config处/up -d 出现错误`，此时就要通过查询具体参数来确定错误位置，大概率出现`TcpTestSucceeded`false错误
一般是**Docker配置错误了**，导致Qdrant拉取失败后Compose中断，而非这两个镜像本身有问题，一般是Docker里的网络代理配置错误或者是VPN的网络配置出了问题，需要在Docker Desktop内部进行配置，配置Proxies,获取`ipconfig`,为自身电脑的IP地址，而非它默认的，且需要在Docker Desktop栏和Container栏均输入`http://自己的IP地址:7890`，改完需要APPLY&RESTART，还需要在VPN软件中打开允许局域网连接，代理端口别变,而后在终端中重来一遍`pull qdrant/qdrant:v1.15.4`,就可以重新再来一遍`docker compose up -d`，然后继续执行即可.
3306端口一般会被MySQL服务占用，我们需要修改成宿主机的端口3307，只需要将修改API/根目录的端口即可，其他的别动，改完端口号需要返回根目录执行`docker compose up -d`,可以看到redis/mysql/qdrant全部都是状态healthy的，而后pnpm dev(启动前后端)，
