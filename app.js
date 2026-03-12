$(document).ready(function() {
    // 命令数据
    const commands = [
        // Git
        { cmd: "git init", desc: "初始化本地仓库", cat: "git" },
        { cmd: "git clone <url>", desc: "克隆远程仓库", cat: "git" },
        { cmd: "git add .", desc: "暂存所有更改", cat: "git" },
        { cmd: "git commit -m 'feat: initial'", desc: "提交更改", cat: "git" },
        { cmd: "git push origin main", desc: "推送到主分支", cat: "git" },
        { cmd: "git pull", desc: "拉取最新代码", cat: "git" },
        { cmd: "git checkout -b <branch>", desc: "创建并切换分支", cat: "git" },
        { cmd: "git status", desc: "查看工作区状态", cat: "git" },
        { cmd: "git log --oneline", desc: "查看简洁提交历史", cat: "git" },
        { cmd: "git stash", desc: "临时保存工作进度", cat: "git" },
        { cmd: "git merge <branch>", desc: "合并指定分支", cat: "git" },
        { cmd: "git rebase main", desc: "变基到主分支", cat: "git" },
        { cmd: "git diff HEAD", desc: "查看未暂存的更改", cat: "git" },
        { cmd: "git reset --hard HEAD~1", desc: "撤销最近一次提交", cat: "git" },

        // NPM
        { cmd: "npm install", desc: "安装所有依赖项", cat: "npm" },
        { cmd: "npm run dev", desc: "启动开发服务器", cat: "npm" },
        { cmd: "npm run build", desc: "构建生产版本", cat: "npm" },
        { cmd: "pnpm add -D tailwindcss", desc: "添加开发依赖 (pnpm)", cat: "npm" },
        { cmd: "npm init -y", desc: "快速初始化项目", cat: "npm" },
        { cmd: "npm install -g nodemon", desc: "全局安装 nodemon", cat: "npm" },
        { cmd: "npm outdated", desc: "检查过时的依赖包", cat: "npm" },
        { cmd: "npm update", desc: "更新所有依赖到最新版", cat: "npm" },
        { cmd: "pnpm install", desc: "pnpm 安装依赖", cat: "npm" },
        { cmd: "pnpm dlx create-next-app", desc: "快速创建 Next.js 项目", cat: "npm" },

        // Docker
        { cmd: "docker ps", desc: "列出运行中的容器", cat: "docker" },
        { cmd: "docker ps -a", desc: "列出所有容器（含已停止）", cat: "docker" },
        { cmd: "docker-compose up -d", desc: "后台启动所有服务", cat: "docker" },
        { cmd: "docker-compose down", desc: "停止并移除所有容器", cat: "docker" },
        { cmd: "docker build -t <name> .", desc: "构建镜像", cat: "docker" },
        { cmd: "docker exec -it <id> sh", desc: "进入容器终端", cat: "docker" },
        { cmd: "docker images", desc: "列出所有本地镜像", cat: "docker" },
        { cmd: "docker logs -f <id>", desc: "实时查看容器日志", cat: "docker" },
        { cmd: "docker rm $(docker ps -aq)", desc: "删除所有已停止容器", cat: "docker" },
        { cmd: "docker rmi <image>", desc: "删除指定镜像", cat: "docker" },
        { cmd: "docker pull nginx", desc: "拉取 nginx 镜像", cat: "docker" },
        { cmd: "docker volume ls", desc: "列出所有数据卷", cat: "docker" },

        // UV
        // UV 基础操作
        { cmd: "uv init", desc: "初始化 Python 项目", cat: "uv" },
        { cmd: "uv add fastapi", desc: "添加依赖库", cat: "uv" },
        { cmd: "uv run main.py", desc: "运行 Python 脚本", cat: "uv" },
        { cmd: "uv venv", desc: "创建虚拟环境", cat: "uv" },
        { cmd: "uv sync", desc: "同步安装所有依赖", cat: "uv" },
        { cmd: "uv remove <pkg>", desc: "移除指定依赖", cat: "uv" },
        
        // UV 换源与索引配置
        { cmd: "uv add fastapi --index-url https://pypi.tuna.tsinghua.edu.cn/simple", desc: "【临时换源】从指定镜像源安装依赖", cat: "uv" },
        { cmd: "export UV_INDEX_URL=https://...", desc: "【全局换源】设置环境变量以永久生效", cat: "uv" },
        { cmd: "uv pip install -i <url> <pkg>", desc: "【兼容换源】使用 pip 模式并指定镜像源", cat: "uv" },

        // UV 项目级换源 (pyproject.toml 配置)
        // 在 [[tool.uv.index]] 中配置 url="https://pypi.tuna.tsinghua.edu.cn/simple"

        // UV 进阶管理
        { cmd: "uv tool install ruff", desc: "全局安装工具", cat: "uv" },
        { cmd: "uv python install 3.12", desc: "安装指定 Python 版本", cat: "uv" },
        { cmd: "uv self update", desc: "升级 uv 自身版本", cat: "uv" },
        { cmd: "uv tree", desc: "查看依赖树（可视化依赖关系）", cat: "uv" },
        { cmd: "uv cache clean", desc: "清理 uv 缓存", cat: "uv" },


        

        // Linux
        { cmd: "ls -la", desc: "列出所有文件详细信息", cat: "linux" },
        { cmd: "sudo systemctl restart nginx", desc: "重启 Nginx 服务", cat: "linux" },
        { cmd: "chmod +x <file>", desc: "赋予执行权限", cat: "linux" },
        { cmd: "grep -r 'text' .", desc: "在目录中递归搜索文本", cat: "linux" },
        { cmd: "tail -f /var/log/syslog", desc: "实时查看系统日志", cat: "linux" },
        { cmd: "df -h", desc: "查看磁盘使用情况", cat: "linux" },
        { cmd: "du -sh *", desc: "查看当前目录各文件大小", cat: "linux" },
        { cmd: "ps aux | grep <name>", desc: "查找指定进程", cat: "linux" },
        { cmd: "kill -9 <pid>", desc: "强制终止进程", cat: "linux" },
        { cmd: "top", desc: "实时查看系统资源占用", cat: "linux" },
        { cmd: "htop", desc: "交互式进程管理器", cat: "linux" },
        { cmd: "tar -czf out.tar.gz <dir>", desc: "压缩目录为 tar.gz", cat: "linux" },
        { cmd: "tar -xzf <file>.tar.gz", desc: "解压 tar.gz 文件", cat: "linux" },
        { cmd: "find . -name '*.log'", desc: "按文件名搜索", cat: "linux" },
        { cmd: "cat /etc/os-release", desc: "查看系统发行版信息", cat: "linux" },
        { cmd: "free -h", desc: "查看内存使用情况", cat: "linux" },
        { cmd: "curl -I https://example.com", desc: "查看网站响应头", cat: "linux" },
        { cmd: "wget <url>", desc: "下载远程文件", cat: "linux" },
        { cmd: "crontab -e", desc: "编辑定时任务", cat: "linux" },

        // SSH
        { cmd: "ssh user@host", desc: "连接到远程服务器", cat: "ssh" },
        { cmd: "ssh -p 2222 user@host", desc: "指定端口连接", cat: "ssh" },
        { cmd: "ssh -i ~/.ssh/key.pem user@host", desc: "使用密钥文件连接", cat: "ssh" },
        { cmd: "ssh-keygen -t ed25519", desc: "生成 ED25519 密钥对", cat: "ssh" },
        { cmd: "ssh-copy-id user@host", desc: "将公钥复制到远程服务器", cat: "ssh" },
        { cmd: "ssh -L 8080:localhost:80 user@host", desc: "本地端口转发", cat: "ssh" },
        { cmd: "ssh -R 9090:localhost:3000 user@host", desc: "远程端口转发", cat: "ssh" },
        { cmd: "ssh -N -D 1080 user@host", desc: "创建 SOCKS5 代理", cat: "ssh" },
        { cmd: "ssh -o StrictHostKeyChecking=no user@host", desc: "跳过主机指纹验证", cat: "ssh" },
        { cmd: "cat ~/.ssh/id_ed25519.pub", desc: "查看本机公钥内容", cat: "ssh" },
        { cmd: "eval $(ssh-agent) && ssh-add", desc: "启动 ssh-agent 并加载密钥", cat: "ssh" },
        { cmd: "ssh -v user@host", desc: "调试模式连接，输出详细信息", cat: "ssh" },
        { cmd: "ssh -J jump@bastion user@target", desc: "通过跳板机连接目标服务器", cat: "ssh" },

        // SCP
        { cmd: "scp file.txt user@host:~/", desc: "上传文件到远程主目录", cat: "scp" },
        { cmd: "scp user@host:~/file.txt .", desc: "从远程下载文件到本地", cat: "scp" },
        { cmd: "scp -r ./dir user@host:~/dir", desc: "递归上传整个目录", cat: "scp" },
        { cmd: "scp -P 2222 file.txt user@host:~/", desc: "指定端口上传文件", cat: "scp" },
        { cmd: "scp -i key.pem file.txt user@host:~/", desc: "使用密钥文件传输", cat: "scp" },
        { cmd: "scp user@h1:~/f.txt user@h2:~/", desc: "在两台远程主机间传输", cat: "scp" },
        { cmd: "scp -C large_file.zip user@host:~/", desc: "启用压缩传输大文件", cat: "scp" },
        { cmd: "rsync -avz ./dir user@host:~/dir", desc: "增量同步目录（推荐替代 scp）", cat: "scp" },
        { cmd: "rsync -avz --delete ./dir user@host:~/dir", desc: "同步并删除远端多余文件", cat: "scp" },
        { cmd: "rsync -avz --progress file user@host:~/", desc: "显示传输进度", cat: "scp" },

        // tmux
        { cmd: "tmux", desc: "启动新的 tmux 会话", cat: "tmux" },
        { cmd: "tmux new -s main", desc: "创建名为 main 的会话", cat: "tmux" },
        { cmd: "tmux ls", desc: "列出所有会话", cat: "tmux" },
        { cmd: "tmux attach -t main", desc: "重新连接到 main 会话", cat: "tmux" },
        { cmd: "tmux kill-session -t main", desc: "终止指定会话", cat: "tmux" },
        { cmd: "Ctrl+b d", desc: "脱离当前会话（保持后台运行）", cat: "tmux" },
        { cmd: "Ctrl+b c", desc: "在当前会话创建新窗口", cat: "tmux" },
        { cmd: "Ctrl+b n", desc: "切换到下一个窗口", cat: "tmux" },
        { cmd: "Ctrl+b p", desc: "切换到上一个窗口", cat: "tmux" },
        { cmd: "Ctrl+b %", desc: "垂直分割窗格", cat: "tmux" },
        { cmd: "Ctrl+b \"", desc: "水平分割窗格", cat: "tmux" },
        { cmd: "Ctrl+b 方向键", desc: "在窗格之间移动焦点", cat: "tmux" },
        { cmd: "Ctrl+b z", desc: "最大化/还原当前窗格", cat: "tmux" },
        { cmd: "Ctrl+b [", desc: "进入滚动/复制模式", cat: "tmux" },
        { cmd: "tmux source ~/.tmux.conf", desc: "重新加载配置文件", cat: "tmux" },
    ];

    // 全局状态
    let currentCategory = localStorage.getItem('cliHubCategory') || 'all';
    let favoriteCommands = JSON.parse(localStorage.getItem('cliHubFavorites')) || [];
    let currentTheme = localStorage.getItem('cliHubTheme') ||
                      (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');

    // 命令索引表（用整数 index 替代 cmd 字符串，避免特殊字符导致的 data 属性解析问题）
    const cmdIndexMap = {};
    commands.forEach((item, index) => {
        cmdIndexMap[index] = item;
    });

    // DOM 元素
    const $commandGrid = $('#commandGrid');
    const $searchInput = $('#searchInput');
    const $emptyState = $('#emptyState');
    const $categoryTitle = $('#categoryTitle');
    const $toast = $('#toast');
    const $toastMsg = $('#toastMsg');
    const $sidebar = $('.sidebar');
    const $mobileToggle = $('.mobile-sidebar-toggle');
    const $themeToggle = $('.theme-toggle');

    // 分类标题映射
    const categoryTitles = {
        all:    '全部命令',
        git:    'Git 常用命令',
        npm:    'NPM / PNPM 包管理',
        docker: 'Docker 容器化',
        uv:     'UV Python 工具',
        linux:  'Linux 基础工具',
        ssh:    'SSH 远程连接',
        scp:    'SCP / rsync 文件传输',
        tmux:   'tmux 终端复用',
    };

    // 初始化
    init();

    function init() {
        setTheme(currentTheme);
        setActiveCategory(currentCategory);
        renderCommands();
        bindEvents();
        initMobileAdaptation();
    }

    function bindEvents() {
        // 分类筛选
        $('.sidebar-item').on('click', function() {
            const cat = $(this).data('cat');
            filterCategory(cat);
            if (window.innerWidth < 768) {
                $sidebar.removeClass('show');
            }
        });

        // 搜索防抖
        let searchDebounce;
        $searchInput.on('input', function() {
            clearTimeout(searchDebounce);
            searchDebounce = setTimeout(() => renderCommands(), 300);
        });

        // 收藏按钮（事件委托，用 data-index）
        $commandGrid.on('click', '.favorite-icon', function(e) {
            e.stopPropagation();
            const $card = $(this).closest('.command-card');
            const idx = parseInt($card.data('index'), 10);
            const cmd = commands[idx].cmd;
            const isFav = favoriteCommands.includes(cmd);

            if (isFav) {
                favoriteCommands = favoriteCommands.filter(item => item !== cmd);
                $card.removeClass('favorite');
                $(this).removeClass('fa-solid').addClass('fa-regular');
                showToast(`已取消收藏: ${cmd}`);
            } else {
                favoriteCommands.push(cmd);
                $card.addClass('favorite');
                $(this).removeClass('fa-regular').addClass('fa-solid');
                showToast(`已收藏: ${cmd}`);
            }

            localStorage.setItem('cliHubFavorites', JSON.stringify(favoriteCommands));
        });

        // 复制命令（事件委托）
        $commandGrid.on('click', '.command-card', function() {
            const idx = parseInt($(this).data('index'), 10);
            copyToClipboard(commands[idx].cmd);
        });

        // 主题切换
        $themeToggle.on('click', function() {
            const newTheme = currentTheme === 'light' ? 'dark' : 'light';
            setTheme(newTheme);
            showToast(`已切换到${newTheme === 'light' ? '浅色' : '深色'}模式`);
        });

        // 跟随系统主题（仅未手动设置时）
        window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function(e) {
            if (!localStorage.getItem('cliHubTheme')) {
                setTheme(e.matches ? 'dark' : 'light');
            }
        });
    }

    function setTheme(theme) {
        currentTheme = theme;
        if (theme === 'dark') {
            $('body').addClass('dark');
        } else {
            $('body').removeClass('dark');
        }
        localStorage.setItem('cliHubTheme', theme);
    }

    function initMobileAdaptation() {
        $mobileToggle.on('click', function() {
            $sidebar.toggleClass('show');
        });

        $('.main-content').on('click', function() {
            if (window.innerWidth < 768 && $sidebar.hasClass('show')) {
                $sidebar.removeClass('show');
            }
        });

        $(window).on('resize', function() {
            if (window.innerWidth >= 768) {
                $sidebar.removeClass('show');
            }
        });
    }

    function setActiveCategory(cat) {
        currentCategory = cat;
        $('.sidebar-item').removeClass('active');
        $(`.sidebar-item[data-cat="${cat}"]`).addClass('active');
        $categoryTitle.text(categoryTitles[cat] || '全部命令');
        localStorage.setItem('cliHubCategory', cat);
    }

    function filterCategory(cat) {
        setActiveCategory(cat);
        renderCommands();
    }

    function renderCommands() {
        const searchTerm = $searchInput.val().toLowerCase().trim();
        $commandGrid.empty();

        const filteredCommands = commands.reduce((acc, item, index) => {
            const matchCategory = currentCategory === 'all' || item.cat === currentCategory;
            const matchSearch = !searchTerm ||
                item.cmd.toLowerCase().includes(searchTerm) ||
                item.desc.toLowerCase().includes(searchTerm);
            if (matchCategory && matchSearch) acc.push({ item, index });
            return acc;
        }, []);

        if (filteredCommands.length === 0) {
            $emptyState.show();
            return;
        }
        $emptyState.hide();

        filteredCommands.forEach(({ item, index }) => {
            const isFavorite = favoriteCommands.includes(item.cmd);
            // 用 data-index 存下标，避免特殊字符破坏 HTML 属性
            const $card = $(`
                <div class="command-card ${isFavorite ? 'favorite' : ''}" data-index="${index}">
                    <div class="card-header">
                        <span class="card-category">${item.cat}</span>
                        <div class="card-actions">
                            <i class="fa-${isFavorite ? 'solid' : 'regular'} fa-star card-icon favorite-icon"></i>
                            <i class="fa-regular fa-copy card-icon copy-icon"></i>
                        </div>
                    </div>
                    <div class="card-command">${escapeHtml(item.cmd)}</div>
                    <div class="card-desc">${escapeHtml(item.desc)}</div>
                </div>
            `);
            $commandGrid.append($card);
        });
    }

    // 转义 HTML 特殊字符，防止 XSS
    function escapeHtml(str) {
        return str
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    function copyToClipboard(text) {
        if (navigator.clipboard) {
            navigator.clipboard.writeText(text)
                .then(() => showToast(`已复制: ${text}`))
                .catch(() => fallbackCopyToClipboard(text));
        } else {
            fallbackCopyToClipboard(text);
        }
    }

    function fallbackCopyToClipboard(text) {
        const $tempInput = $('<textarea>');
        $tempInput.css({ position: 'fixed', opacity: 0 });
        $('body').append($tempInput);
        $tempInput.val(text).select()[0].setSelectionRange(0, 99999);
        document.execCommand('copy');
        $tempInput.remove();
        showToast(`已复制: ${text}`);
    }

    // 防止 toast 重复触发时计时器叠加
    let toastTimer = null;
    function showToast(message) {
        $toastMsg.text(message);
        $toast.addClass('show');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => $toast.removeClass('show'), 2500);
    }
});