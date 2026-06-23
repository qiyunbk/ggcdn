/* ==========================================================================
   CDN 加速网站 - 主脚本 main.js
   --------------------------------------------------------------------------
   说明：本文件包含全站交互功能，各功能模块已用注释分隔，方便修改。
   ========================================================================== */

/* ======================== 1. 主题切换 ======================== */
// 页面加载时立即应用已保存的主题，避免闪烁（IIFE 立即执行）
(function () {
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
})();

function initThemeToggle() {
    const toggleBtn = document.querySelector('.theme-toggle');
    if (!toggleBtn) return;

    // 初始化按钮图标
    updateThemeIcon();

    toggleBtn.addEventListener('click', function () {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);  // 保存到本地存储
        updateThemeIcon();
    });
}

// 太阳图标 SVG（亮色模式时显示，点击切换到暗色）
const ICON_SUN = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>';
// 月亮图标 SVG（暗色模式时显示，点击切换到亮色）
const ICON_MOON = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';

// 根据当前主题更新按钮图标（用精致 SVG 替代 emoji）
function updateThemeIcon() {
    const toggleBtn = document.querySelector('.theme-toggle');
    if (!toggleBtn) return;
    const currentTheme = document.documentElement.getAttribute('data-theme');
    toggleBtn.innerHTML = currentTheme === 'dark' ? ICON_SUN : ICON_MOON;
}

/* ======================== 2. 移动端菜单切换 ======================== */
function initMobileMenu() {
    const toggle = document.querySelector('.navbar-toggle');
    const menu = document.querySelector('.navbar-menu');
    if (!toggle || !menu) return;

    toggle.addEventListener('click', function () {
        menu.classList.toggle('show');
    });

    // 点击菜单项后自动收起菜单
    menu.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', function () {
            menu.classList.remove('show');
        });
    });
}

/* ======================== 3. 返回顶部按钮 + 导航栏滚动效果 ======================== */
function initBackToTop() {
    const btn = document.querySelector('.back-to-top');
    const navbar = document.getElementById('navbar');

    // 滚动时：控制返回顶部按钮显示 + 导航栏毛玻璃效果
    window.addEventListener('scroll', function () {
        const scrolled = window.scrollY > 20;

        // 导航栏：滚动后加毛玻璃背景
        if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 10);

        // 返回顶部按钮：滚动超过 400px 显示
        if (btn) btn.classList.toggle('show', window.scrollY > 400);
    });

    // 点击平滑滚动到顶部
    if (btn) {
        btn.addEventListener('click', function () {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }
}

/* ======================== 4. 使用页面 - 数据渲染（大类 → 资源 两层） ======================== */
function renderUsageContent() {
    const container = document.getElementById('usage-content');
    if (!container) return;  // 非使用页面则跳过

    let html = '';

    // 遍历所有大类
    CDN_DATA.forEach(function (category) {
        // 大类标题区
        html += '<section class="cat-block" id="cat-' + category.id + '">';
        html += '  <div class="cat-head">';
        html += '    <div class="cat-icon">' + category.icon + '</div>';
        html += '    <div>';
        html += '      <h2 class="cat-title">' + category.name + '</h2>';
        html += '      <p class="cat-desc">' + category.desc + '</p>';
        html += '    </div>';
        html += '  </div>';

        // 大类下直接列出资源
        html += '  <div class="resource-grid">';
        (category.resources || []).forEach(function (res, index) {
            const escapedCode = escapeHtml(res.code);
            const codeId = category.id + '-' + index;

            html += '  <div class="resource-card">';
            html += '    <div class="card-header">';
            html += '      <span class="card-title">' + res.name + '</span>';
            html += '      <span class="card-version">v' + res.version + '</span>';
            html += '    </div>';
            html += '    <p class="card-desc">' + res.desc + '</p>';
            html += '    <div class="code-block">';
            html += '      <code id="code-' + codeId + '">' + escapedCode + '</code>';
            html += '      <button class="copy-btn" data-target="code-' + codeId + '" title="复制代码">⧉</button>';
            html += '    </div>';
            html += '    <div class="card-footer">';
            html += '      <a href="' + res.cdnUrl + '" target="_blank" rel="noopener" class="card-link">查看链接 →</a>';
            html += '    </div>';
            html += '  </div>';
        });
        html += '  </div>';  // resource-grid

        html += '</section>';  // cat-block
    });

    container.innerHTML = html;
}

/* HTML转义函数：防止特殊字符破坏页面结构 */
function escapeHtml(str) {
    if (!str) return '';
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
}

/* ======================== 5. 使用页面 - 一键复制功能 ======================== */
function initCopyButtons() {
    document.querySelectorAll('.copy-btn').forEach(function (btn) {
        btn.addEventListener('click', function () {
            // 找到对应代码块
            const codeEl = document.getElementById(btn.dataset.target);
            if (!codeEl) return;

            // 获取代码文本（innerText自动反转义HTML实体）
            const text = codeEl.innerText;

            // 使用Clipboard API复制
            navigator.clipboard.writeText(text).then(function () {
                // 复制成功：按钮变色 + 显示提示
                btn.classList.add('copied');
                btn.innerHTML = '✓';
                showToast('复制成功！已复制到剪贴板');

                // 2秒后恢复按钮状态
                setTimeout(function () {
                    btn.classList.remove('copied');
                    btn.innerHTML = '⧉';
                }, 2000);
            }).catch(function () {
                // 降级方案：兼容旧浏览器
                fallbackCopy(text, btn);
            });
        });
    });
}

/* 复制功能降级方案（兼容不支持Clipboard API的浏览器） */
function fallbackCopy(text, btn) {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    try {
        document.execCommand('copy');
        btn.classList.add('copied');
        btn.innerHTML = '✓';
        showToast('复制成功！');
        setTimeout(function () {
            btn.classList.remove('copied');
            btn.innerHTML = '⧉';
        }, 2000);
    } catch (e) {
        showToast('复制失败，请手动复制');
    }
    document.body.removeChild(textarea);
}

/* 显示提示弹窗（复制成功/失败提示） */
function showToast(message) {
    let toast = document.querySelector('.toast');
    if (!toast) {
        toast = document.createElement('div');
        toast.className = 'toast';
        document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add('show');
    setTimeout(function () {
        toast.classList.remove('show');
    }, 2000);
}

/* ======================== 6. 使用页面 - 搜索过滤功能 ======================== */
function initSearch() {
    const searchInput = document.getElementById('search-input');
    if (!searchInput) return;

    searchInput.addEventListener('input', function () {
        const keyword = searchInput.value.trim().toLowerCase();
        const cards = document.querySelectorAll('.resource-card');
        const sections = document.querySelectorAll('.category-section');

        cards.forEach(function (card) {
            const searchData = card.dataset.search || '';
            // 匹配则显示，不匹配则隐藏
            if (keyword === '' || searchData.indexOf(keyword) !== -1) {
                card.style.display = '';
            } else {
                card.style.display = 'none';
            }
        });

        // 隐藏没有匹配卡片的整个分类板块
        sections.forEach(function (section) {
            const visibleCards = section.querySelectorAll('.resource-card:not([style*="display: none"])');
            section.style.display = visibleCards.length > 0 ? '' : 'none';
        });
    });
}

/* ======================== 7. 使用页面 - 分类标签切换 ======================== */
function initCategoryTabs() {
    const tabs = document.querySelectorAll('.category-tab');
    if (tabs.length === 0) return;

    tabs.forEach(function (tab) {
        tab.addEventListener('click', function () {
            // 更新标签高亮状态
            tabs.forEach(function (t) { t.classList.remove('active'); });
            tab.classList.add('active');

            const target = tab.dataset.target;
            if (target === 'all') {
                // "全部"标签：显示所有分类
                document.querySelectorAll('.category-section').forEach(function (s) {
                    s.style.display = '';
                });
            } else {
                // 只显示对应分类，隐藏其他
                document.querySelectorAll('.category-section').forEach(function (s) {
                    s.style.display = s.id === target ? '' : 'none';
                });
            }
        });
    });
}

/* ======================== 8. 致谢页面 - 数据渲染 ======================== */
function renderThanksContent() {
    // 渲染统计数据
    const statsContainer = document.getElementById('thanks-stats');
    if (statsContainer && typeof THANKS_STATS !== 'undefined') {
        statsContainer.innerHTML = THANKS_STATS.map(function (stat) {
            return '<div class="t-stat"><span class="t-stat-num">' + stat.value +
                '</span><span class="t-stat-label">' + stat.label + '</span></div>';
        }).join('');
    }

    // 渲染技术与服务（致谢对象）
    const peopleContainer = document.getElementById('thanks-people');
    if (peopleContainer && typeof THANKS_PEOPLE !== 'undefined') {
        peopleContainer.innerHTML = THANKS_PEOPLE.map(function (p) {
            return '<a href="' + p.url + '" target="_blank" rel="noopener" class="thanks-person">' +
                '  <div class="tp-head">' +
                '    <span class="tp-logo">' + p.name.charAt(0) + '</span>' +
                '    <span class="tp-tag">' + p.tag + '</span>' +
                '  </div>' +
                '  <h4 class="tp-name">' + p.name + '</h4>' +
                '  <p class="tp-desc">' + p.desc + '</p>' +
                '  <span class="tp-link">访问官网 <i class="fas fa-arrow-right"></i></span>' +
                '</a>';
        }).join('');
    }

    // 渲染支持方式
    const supportContainer = document.getElementById('support-grid');
    if (supportContainer && typeof SUPPORT_WAYS !== 'undefined') {
        supportContainer.innerHTML = SUPPORT_WAYS.map(function (s) {
            // 赞助项：按钮悬浮显示二维码（微信支付宝合一）
            if (s.qrcode) {
                return '<div class="support-card support-sponsor">' +
                    '  <div class="icon">' + s.icon + '</div>' +
                    '  <h3>' + s.title + '</h3>' +
                    '  <p>' + s.desc + '</p>' +
                    '  <span class="sc-action sponsor-btn">' + s.action +
                    '    <i class="fas fa-qrcode"></i>' +
                    '    <span class="sponsor-qr">' +
                    '      <img src="assets/qrcode/qrcode.png" alt="收款二维码" onerror="this.style.display=\'none\';this.nextElementSibling.style.display=\'flex\'">' +
                    '      <span class="sponsor-qr-fallback">请放置二维码图片<br>assets/qrcode/qrcode.png</span>' +
                    '    </span>' +
                    '  </span>' +
                    '</div>';
            }
            return '<a href="' + s.link + '" target="_blank" rel="noopener" class="support-card">' +
                '  <div class="icon">' + s.icon + '</div>' +
                '  <h3>' + s.title + '</h3>' +
                '  <p>' + s.desc + '</p>' +
                '  <span class="sc-action">' + s.action + ' <i class="fas fa-arrow-right"></i></span>' +
                '</a>';
        }).join('');
    }
}

/* ======================== 9. 通用 - 当前导航高亮 ======================== */
function initNavHighlight() {
    // 获取当前页面文件名
    const path = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.navbar-menu a').forEach(function (link) {
        const href = link.getAttribute('href');
        if (href === path || (path === '' && href === 'index.html')) {
            link.classList.add('active');
        }
    });
}

/* ======================== 页面加载完成后初始化所有功能 ======================== */
document.addEventListener('DOMContentLoaded', function () {
    initThemeToggle();      // 主题切换
    initMobileMenu();       // 移动端菜单
    initBackToTop();        // 返回顶部 + 导航栏滚动效果
    renderUsageContent();   // 渲染使用页面内容（大类/小类/资源）
    initCopyButtons();      // 一键复制（首页+使用页通用）
    renderThanksContent();  // 渲染致谢页面内容
    initNavHighlight();     // 导航高亮
});
