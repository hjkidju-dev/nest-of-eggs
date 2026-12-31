(() => {
  const BIRDS = {
    silkie: {
      name: '丝羽乌骨鸡',
      source: '观赏禽蛋',
      image: 'assets/bird-silkie.webp',
      desc: '浑身蓬松如云朵般的丝状绒羽，顶着一团毛绒绒的凤冠，最喜欢窝在松软刨花里让人轻抚。'
    },
    bantam: {
      name: '矮脚小鸡',
      source: '后院农家蛋',
      image: 'assets/bird-bantam.webp',
      desc: '圆滚滚的奶油棕小身板，精力最旺盛，总爱带头凑到喂食器前叽叽催着加开口料。'
    },
    quail: {
      name: '斑纹鹌鹑',
      source: '田园种蛋',
      image: 'assets/bird-quail.webp',
      desc: '娇小机灵的栗斑小圆球，破壳动作飞快，受惊时会缩成一团，熟了之后格外粘手心。'
    },
    golden_pheasant: {
      name: '红腹锦鸡',
      source: '珍禽彩蛋',
      image: 'assets/bird-golden-pheasant.webp',
      desc: '披着金冠与绯红胸羽的华丽小伙伴，成长换羽阶段每一周都能看到截然不同的羽色惊喜。'
    },
    blue_peafowl: {
      name: '蓝孔雀',
      source: '珍禽彩蛋',
      image: 'assets/bird-blue-peafowl.webp',
      desc: '举止优雅的小窝明星，需要更宽敞的育雏空间，养大毕业后在牧场开屏格外惊艳。'
    },
    white_peafowl: {
      name: '白孔雀',
      source: '珍禽彩蛋',
      image: 'assets/bird-white-peafowl.webp',
      desc: '通体洁白如初雪的珍稀孔雀，性情安静温和，在温暖的黄灯下像一团会呼吸的羽毛云。'
    },
    sakura: {
      name: '樱花雏',
      source: '奇幻彩蛋',
      image: 'assets/bird-sakura.webp',
      desc: '头顶绽放着柔粉花瓣羽冠的春日访客，圆溜溜的大眼睛一眨一眨，是图鉴里的人气收藏。'
    },
    starlight: {
      name: '星光雏',
      source: '奇幻彩蛋',
      image: 'assets/bird-starlight.webp',
      desc: '翼尖点缀着微光星斑的夜色小家伙，熄灯后的红光小窝里，它总是睡得最香甜的那一只。'
    },
    phoenix: {
      name: '绯羽凤雏',
      source: '奇幻彩蛋',
      image: 'assets/bird-phoenix.webp',
      desc: '自带暖金霞光羽尾的传说幼鸟，偏爱暖区灯下的阳光角落，是整窝毕业全家福的压轴主角。'
    }
  };

  const SHOTS = [
    {
      src: 'assets/shot-incubator.jpg',
      alt: '游戏实机截图：全自动孵化器开孵准备',
      caption: '开孵准备 · 10 格蛋托、温湿度面板与多款孵化设备'
    },
    {
      src: 'assets/shot-brooder.jpg',
      alt: '游戏实机截图：多品种纸箱育雏日常',
      caption: '纸箱育雏日常 · 铺垫料、调夹灯、观察小鸡状态'
    },
    {
      src: 'assets/shot-rare.jpg',
      alt: '游戏实机截图：珍禽同窝成长',
      caption: '珍禽同窝 · 蓝孔雀、红腹锦鸡、白孔雀与乌骨鸡齐聚'
    },
    {
      src: 'assets/shot-fantasy.jpg',
      alt: '游戏实机截图：奇幻鸟类同窝',
      caption: '奇幻彩蛋 · 邂逅星光与樱花等特别品种伙伴'
    }
  ];

  // Bird Field Guide switcher
  const birdImage = document.getElementById('specimen-image');
  const birdName = document.getElementById('specimen-name');
  const birdSource = document.getElementById('specimen-source');
  const birdDesc = document.getElementById('specimen-desc');
  const chips = Array.from(document.querySelectorAll('.bird-chip'));
  let switchTimer = null;

  function selectBird(key, moveFocus) {
    const bird = BIRDS[key];
    if (!bird || !birdImage) return;

    chips.forEach((chip) => {
      const active = chip.dataset.bird === key;
      chip.setAttribute('aria-selected', String(active));
      chip.tabIndex = active ? 0 : -1;
      if (active && moveFocus) {
        chip.focus();
      }
    });

    clearTimeout(switchTimer);
    birdImage.classList.add('is-switching');
    switchTimer = setTimeout(() => {
      birdImage.src = bird.image;
      birdImage.alt = `${bird.name} 手绘立绘`;
      birdName.textContent = bird.name;
      birdSource.textContent = bird.source;
      birdDesc.textContent = bird.desc;
      birdImage.classList.remove('is-switching');
    }, 150);
  }

  chips.forEach((chip, index) => {
    chip.tabIndex = index === 0 ? 0 : -1;
    chip.addEventListener('click', () => selectBird(chip.dataset.bird, false));
    chip.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
        event.preventDefault();
        const next = chips[(index + 1) % chips.length];
        selectBird(next.dataset.bird, true);
      } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
        event.preventDefault();
        const prev = chips[(index - 1 + chips.length) % chips.length];
        selectBird(prev.dataset.bird, true);
      }
    });
  });

  // Screenshot Lightbox
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxClose = document.getElementById('lightbox-close');
  const lightboxPrev = document.getElementById('lightbox-prev');
  const lightboxNext = document.getElementById('lightbox-next');
  const shotTriggers = Array.from(document.querySelectorAll('.shot-trigger'));
  let currentShot = 0;

  function renderShot(index) {
    currentShot = (index + SHOTS.length) % SHOTS.length;
    const item = SHOTS[currentShot];
    lightboxImg.src = item.src;
    lightboxImg.alt = item.alt;
    lightboxCaption.textContent = item.caption;
  }

  shotTriggers.forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.shotIndex || 0);
      renderShot(idx);
      if (lightbox && typeof lightbox.showModal === 'function') {
        lightbox.showModal();
      }
    });
  });

  if (lightbox) {
    lightboxClose?.addEventListener('click', () => lightbox.close());
    lightboxPrev?.addEventListener('click', () => renderShot(currentShot - 1));
    lightboxNext?.addEventListener('click', () => renderShot(currentShot + 1));

    lightbox.addEventListener('click', (event) => {
      if (event.target === lightbox) {
        lightbox.close();
      }
    });

    lightbox.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        renderShot(currentShot - 1);
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        renderShot(currentShot + 1);
      }
    });
  }

  // Copy TapTap Share Link
  const toast = document.getElementById('toast');
  let toastTimer = null;

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('is-visible');
    }, 2400);
  }

  async function copyShareUrl(url) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(url);
      } else {
        const input = document.createElement('textarea');
        input.value = url;
        input.setAttribute('readonly', '');
        input.style.position = 'fixed';
        input.style.opacity = '0';
        document.body.appendChild(input);
        input.select();
        document.execCommand('copy');
        document.body.removeChild(input);
      }
      showToast('已复制 TapTap 分享链接：' + url);
    } catch {
      showToast('复制失败，请直接点击“TapTap 游戏主页”访问');
    }
  }

  document.querySelectorAll('[data-share-url]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const url = btn.getAttribute('data-share-url');
      if (url) copyShareUrl(url);
    });
  });
})();
