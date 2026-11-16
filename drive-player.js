/* Keep playback in the supported Google Drive preview, without external playback links. */
window.mountInlineDrivePlayer = function (project, container, externalLink) {
    const match = project.mediaUrl.match(/\/file\/d\/([^/?]+)/) || project.mediaUrl.match(/[?&]id=([^&]+)/);
    if (!match || !project.mediaUrl.includes('drive.google.com')) return false;
    window.disposeInlineDrivePlayer?.();
    externalLink.parentElement.hidden = true;
    container.classList.add('drive-inline');
    const shell = document.createElement('div');
    shell.className = 'drive-player';
    const viewport = document.createElement('div');
    viewport.className = 'drive-viewport';
    const frame = document.createElement('iframe');
    frame.src = `https://drive.google.com/file/d/${encodeURIComponent(match[1])}/preview`;
    frame.title = `${project.title} — video player`;
    frame.allow = 'autoplay; fullscreen; encrypted-media; picture-in-picture';
    frame.allowFullscreen = true;
    const toolbar = document.createElement('div');
    toolbar.className = 'drive-toolbar';
    const status = document.createElement('span');
    status.className = 'drive-status';
    status.setAttribute('role', 'status');
    status.textContent = 'Loading player…';
    const retry = document.createElement('button');
    retry.type = 'button'; retry.textContent = 'Retry'; retry.hidden = true;
    const expand = document.createElement('button');
    expand.type = 'button'; expand.textContent = 'Larger view';
    expand.setAttribute('aria-expanded', 'false');
    toolbar.append(status, retry, expand);
    viewport.append(frame);
    shell.append(viewport, toolbar);
    container.replaceChildren(shell);
    const modal = document.getElementById('projectModal');
    const mediaSide = container.closest('.modal-media-side');
    const compactQuery = window.matchMedia('(max-width: 767px), (max-width: 1024px) and (max-height: 600px)');
    // Budget for actual controls and padding; resize the same iframe without reloading.
    function fitPlayer() {
        const viewportHeight = window.visualViewport?.height || window.innerHeight;
        modal.style.setProperty('--drive-viewport-height', `${Math.floor(viewportHeight)}px`);
        const padding = getComputedStyle(mediaSide);
        const verticalPadding = parseFloat(padding.paddingTop) + parseFloat(padding.paddingBottom);
        const budget = viewportHeight * (compactQuery.matches ? 1 : 0.85);
        const available = Math.max(1, budget - verticalPadding - toolbar.offsetHeight - 24);
        const preferred = project.aspect === 'portrait' ? 720 : Math.max(240, container.clientWidth * 9 / 16 + 64);
        const height = `${Math.floor(Math.min(preferred, available))}px`;
        if (shell.style.getPropertyValue('--drive-frame-height') !== height) shell.style.setProperty('--drive-frame-height', height);
        // Give Drive room to lay out its controls, then scale the ENTIRE frame.
        // Changing only its outer height cannot fix controls overflowing inside Drive.
        const width = viewport.clientWidth;
        const renderedHeight = viewport.clientHeight;
        if (!width || !renderedHeight) return;
        const canvasWidth = Math.max(800, width);
        const scale = width / canvasWidth;
        frame.style.setProperty('--drive-canvas-width', `${canvasWidth}px`);
        frame.style.setProperty('--drive-canvas-height', `${renderedHeight / scale}px`);
        frame.style.setProperty('--drive-canvas-scale', String(scale));
    }
    const resizeObserver = new ResizeObserver(fitPlayer);
    resizeObserver.observe(container);
    resizeObserver.observe(toolbar);
    resizeObserver.observe(viewport);
    window.addEventListener('resize', fitPlayer);
    window.visualViewport?.addEventListener('resize', fitPlayer);
    fitPlayer();
    let timer;
    const startTimer = () => {
        clearTimeout(timer);
        timer = setTimeout(() => {
            status.textContent = 'Player taking longer than expected.';
            retry.hidden = false;
        }, 15000);
    };
    frame.addEventListener('load', () => {
        clearTimeout(timer);
        status.textContent = '';
        retry.hidden = true;
    });
    retry.addEventListener('click', () => {
        status.textContent = 'Loading player…'; retry.hidden = true;
        frame.src = frame.src;
        startTimer();
    });
    function setExpanded(value) {
        shell.classList.toggle('is-expanded', value);
        modal.classList.toggle('drive-expanded', value);
        expand.textContent = value ? 'Back to project' : 'Larger view';
        expand.setAttribute('aria-expanded', String(value));
        fitPlayer();
    }
    expand.addEventListener('click', () => setExpanded(!shell.classList.contains('is-expanded')));
    function onExpandedEscape(event) {
        if (event.key === 'Escape' && shell.classList.contains('is-expanded')) {
            event.preventDefault();
            event.stopPropagation();
            if (typeof event.stopImmediatePropagation === 'function') event.stopImmediatePropagation();
            setExpanded(false);
            expand.focus();
        }
    }
    document.addEventListener('keydown', onExpandedEscape, true);
    window.disposeInlineDrivePlayer = () => {
        clearTimeout(timer);
        resizeObserver.disconnect();
        document.removeEventListener('keydown', onExpandedEscape, true);
        window.removeEventListener('resize', fitPlayer);
        window.visualViewport?.removeEventListener('resize', fitPlayer);
        modal.classList.remove('drive-expanded');
        frame.src = 'about:blank';
        frame.remove();
        window.disposeInlineDrivePlayer = null;
    };
    startTimer();
    return true;
};
