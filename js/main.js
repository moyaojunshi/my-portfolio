const portfolioItems = [
    {
        id: 1,
        type: 'blog',
        title: 'Vue 3 组合式 API 入门指南',
        description: '从零开始学习 Vue 3 的组合式 API，掌握 setup、ref、reactive 等核心概念',
        date: '2024-05-10',
        tags: ['Vue', '前端', 'JavaScript'],
        file: 'content/blog/vue3-guide.md'
    },
    {
        id: 2,
        type: 'blog',
        title: 'Docker 容器化部署最佳实践',
        description: '如何使用 Docker 将应用容器化并部署到生产环境',
        date: '2024-04-25',
        tags: ['Docker', 'DevOps', '部署'],
        file: 'content/blog/docker-practice.md'
    },
    {
        id: 3,
        type: 'video',
        title: 'React Hooks 实战教程',
        description: '通过实际项目学习 useState、useEffect、useContext 等常用 Hooks',
        date: '2024-04-15',
        tags: ['React', '视频教程', '前端'],
        videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ'
    },
    {
        id: 4,
        type: 'video',
        title: 'Node.js 构建 RESTful API',
        description: '使用 Express.js 构建完整的 RESTful API 服务',
        date: '2024-03-20',
        tags: ['Node.js', '后端', 'API'],
        videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ'
    },
    {
        id: 5,
        type: 'ppt',
        title: '微服务架构设计分享',
        description: '微服务架构的核心概念、设计模式和实施策略',
        date: '2024-03-05',
        tags: ['架构', '微服务', '分享'],
        slidesUrl: 'https://www.slideshare.net/slideshow/embed_code/key/abc123'
    },
    {
        id: 6,
        type: 'ppt',
        title: 'TypeScript 高级类型技巧',
        description: '深入理解 TypeScript 的类型系统和高级用法',
        date: '2024-02-18',
        tags: ['TypeScript', '前端', '类型系统'],
        slidesUrl: 'https://www.slideshare.net/slideshow/embed_code/key/def456'
    }
];

function renderPortfolio(items) {
    const grid = document.getElementById('portfolio-grid');
    grid.innerHTML = items.map(item => {
        const typeColors = {
            blog: 'bg-green-100 text-green-800',
            video: 'bg-red-100 text-red-800',
            ppt: 'bg-purple-100 text-purple-800'
        };
        const typeIcons = {
            blog: '📝',
            video: '🎬',
            ppt: '📊'
        };
        const typeLabels = {
            blog: '博客',
            video: '视频',
            ppt: '演示'
        };

        return `
            <div class="portfolio-card bg-white rounded-xl shadow-md overflow-hidden cursor-pointer" data-type="${item.type}" onclick="openItem(${item.id})">
                <div class="p-6">
                    <div class="flex items-center gap-2 mb-3">
                        <span class="${typeColors[item.type]} px-3 py-1 rounded-full text-sm font-medium">${typeIcons[item.type]} ${typeLabels[item.type]}</span>
                        <span class="text-gray-400 text-sm">${item.date}</span>
                    </div>
                    <h3 class="text-xl font-bold text-gray-800 mb-2">${item.title}</h3>
                    <p class="text-gray-600 mb-4">${item.description}</p>
                    <div class="flex flex-wrap gap-2">
                        ${item.tags.map(tag => `<span class="bg-gray-100 text-gray-600 px-2 py-1 rounded text-sm">#${tag}</span>`).join('')}
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

function filterItems(type) {
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active', 'bg-blue-600', 'text-white');
        btn.classList.add('bg-gray-200', 'text-gray-700');
    });
    event.target.classList.add('active', 'bg-blue-600', 'text-white');
    event.target.classList.remove('bg-gray-200', 'text-gray-700');

    const filtered = type === 'all' ? portfolioItems : portfolioItems.filter(item => item.type === type);
    renderPortfolio(filtered);
}

async function openItem(id) {
    const item = portfolioItems.find(i => i.id === id);
    if (!item) return;

    const modal = document.getElementById('modal');
    const title = document.getElementById('modal-title');
    const content = document.getElementById('modal-content');

    title.textContent = item.title;

    if (item.type === 'blog') {
        try {
            const response = await fetch(item.file);
            const markdown = await response.text();
            content.innerHTML = `<div class="markdown-body">${marked.parse(markdown)}</div>`;
        } catch {
            content.innerHTML = `<div class="text-center py-12 text-gray-500">
                <p class="text-4xl mb-4">📝</p>
                <p class="text-lg">博客内容示例</p>
                <p class="mt-4 text-sm">这里将显示 Markdown 渲染后的博客内容</p>
            </div>`;
        }
    } else if (item.type === 'video') {
        content.innerHTML = `
            <div class="aspect-video bg-gray-900 rounded-lg overflow-hidden">
                <iframe src="${item.videoUrl}" class="w-full h-full" frameborder="0" allowfullscreen></iframe>
            </div>
            <p class="mt-4 text-gray-600">${item.description}</p>
        `;
    } else if (item.type === 'ppt') {
        content.innerHTML = `
            <div class="aspect-video bg-gray-100 rounded-lg overflow-hidden">
                <div class="w-full h-full flex items-center justify-center">
                    <div class="text-center">
                        <p class="text-4xl mb-4">📊</p>
                        <p class="text-gray-600">演示文稿嵌入区域</p>
                        <p class="text-sm text-gray-400 mt-2">可嵌入 Google Slides、SlideShare 等</p>
                    </div>
                </div>
            </div>
            <p class="mt-4 text-gray-600">${item.description}</p>
        `;
    }

    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    const modal = document.getElementById('modal');
    modal.classList.add('hidden');
    document.body.style.overflow = '';
}

document.getElementById('modal').addEventListener('click', (e) => {
    if (e.target.id === 'modal') closeModal();
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
});

renderPortfolio(portfolioItems);
