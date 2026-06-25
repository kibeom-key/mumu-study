    // ══════════════════════════════════════════════════════════════════════════
    // i18n — URL 해시 #ko / #en / #ja 로 언어 선택
    // ══════════════════════════════════════════════════════════════════════════
    function detectLang() {
      const hash = location.hash.replace('#', '').trim();
      if (['ko','en','ja'].includes(hash)) return hash;
      const nav = (navigator.language || '').slice(0, 2);
      return ['ko','ja'].includes(nav) ? nav : 'en';
    }
    const currentLang = detectLang();

    if (currentLang === 'ja') {
      const _jfont = document.createElement('link');
      _jfont.rel  = 'stylesheet';
      _jfont.href = 'https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@400;700&display=swap';
      document.head.appendChild(_jfont);
      document.body.style.fontFamily = "'Noto Sans JP', sans-serif";
    }

    const STRINGS = {
      ko: {
        privacyTitle:   '걱정 마세요.',
        privacyDesc:    '본 사이트의 AI 감시는 외부 서버로 그 어떤 영상도 송출하지 않으며, 오직 당신의 브라우저 안에서만 독립적으로 연산(Local AI)됩니다.',
        aiUsageDesc:    'AI는 자리이탈 및 핸드폰 사용 감지에만 사용됩니다.',
        btnStartApp:    'STUDY WITH ME',
        loadingAI:      'AI 모델 불러오는 중...',
        loadingCam:     '카메라 권한 요청 중...',
        loadingReady:   '준비 완료',
        techTitle1:     '브라우저 연산 방식',
        techDesc1:      'TensorFlow.js를 통해 당신의 CPU/GPU 자원만을 사용합니다. 네트워크 탭을 확인해 보세요. 외부로 나가는 영상 패킷은 0입니다.',
        techTitle2:     '휘발성 아키텍처',
        techDesc2:      '세션이 끝나거나 페이지를 벗어나면, 웹캠이 인식한 모든 정보가 즉시 사라집니다. 웹캠 영상은 저장되지 않습니다.',
        techTitle3:     '로컬 저장 항목',
        techDesc3:      '브라우저 캐시 삭제, Safari 7일 미방문, 기기 교체 시 데이터가 삭제될 수 있습니다. 중요한 기록은 직접 백업하세요.',
        techTitle4:     '익명 이용 통계',
        techDesc4:      '서비스 안정성과 유입 경로 파악을 위해 최소한의 익명 통계만 전송됩니다. 웹캠 영상·개인 정보는 포함되지 않습니다.',
        importBtn:      '기록 불러오기',
        exportBtn:      '기록 백업',
        backupNudge:    '누적 기록은 브라우저 환경에 따라 사라질 수 있어요. 가끔 백업해두세요.',
        importError:    '파일을 읽을 수 없습니다. 올바른 백업 파일인지 확인해주세요.',
        todayAccum:     '오늘 누적',
        totalAccum:     '전체 누적',
        totalSection:   'TOTAL',
        progressLabel:  '진행률',
        focusQuality:   '집중력',
        cameraIdleHtml: '집중 시작 후<br>활성화됩니다',
        cameraNoDevice: '카메라 없이<br>타이머 모드',
        statusIdle:     '대기 중',
        btnSessionStart:'집중 시작',
        btnSessionEnd:  '집중 종료',
        btnResume:      '재개',
        breakPee:       'Pee',
        breakPoo:       'Poop',
        resultTitle:    '오늘의 집중 리포트',
        statFocus:      '집중',
        statAway:       '자리이탈',
        statPhone:      '폰 사용',
        statErosion:    '위반',
        btnRestart:     '다시 시작',
        statFocusScore: '집중력',
        statAchieve:    '달성률',
        statAchievedPre:'달성',
        countSuffix:    '회',
        statGoal:       '목표',
        accumGrade:     '누적 등급',
        accumFocus:     '평균 집중',
        accumTotal:     '총 공부',
        btnDownload:    '카드 저장',
        studyQuote:     '뇌를 채우는 것은 고통스럽지만, 비어있는 것은 비참하다.',
        mobileTitle:    'PC에서 접속해 주세요',
        mobileDesc:     '이 서비스는 웹캠과 넓은 화면이 필요합니다. 데스크탑 또는 노트북 브라우저에서 접속해 주세요.',
        mobileHint:     'PC · Desktop · Laptop only',
        camDeniedTitle: '카메라 접근이 차단되었습니다',
        camDeniedBody:  '주소창 잠금 아이콘 클릭 후 \'허용\'으로 변경하고 다시 시도를 눌러주세요',
        camNoDeviceTitle:'카메라가 감지되지 않습니다',
        camNoDeviceBody: '카메라를 연결하고 다시 시도를 눌러주세요',
        camRetry:       '다시 시도',
        camDetectHint:  '자리이탈 및 폰 사용만 감지',
        toastShortSession: '너무 짧은 세션은 기록되지 않아요.',
      },
      en: {
        privacyTitle:   "Don't worry.",
        privacyDesc:    "This site's AI monitoring never transmits any video to external servers — all inference runs locally in your browser (Local AI).",
        aiUsageDesc:    'AI is used only to detect absence and phone use.',
        btnStartApp:    'STUDY WITH ME',
        loadingAI:      'Loading AI model...',
        loadingCam:     'Requesting camera permission...',
        loadingReady:   'Ready',
        techTitle1:     'Browser-Side Processing',
        techDesc1:      'Uses only your CPU/GPU via TensorFlow.js. Check your network tab — zero outbound video packets.',
        techTitle2:     'Volatile Architecture',
        techDesc2:      'Once you leave or refresh, everything the webcam detected disappears instantly. Webcam footage is never saved.',
        techTitle3:     'What Gets Saved',
        techDesc3:      'Data may be lost when clearing browser cache, after 7 days without visiting on Safari, or when switching devices. Back up your records manually.',
        techTitle4:     'Anonymous Analytics',
        techDesc4:      'Minimal anonymous usage stats are sent to keep the service stable and understand traffic sources. No webcam footage or personal data included.',
        importBtn:      'Import Records',
        exportBtn:      'Backup Records',
        backupNudge:    'Accumulated records may be lost depending on your browser. Back up occasionally.',
        importError:    'Could not read the file. Please make sure it is a valid backup file.',
        todayAccum:     "Today's Total",
        totalAccum:     'Total Accum.',
        totalSection:   'TOTAL',
        progressLabel:  'Progress',
        focusQuality:   'Quality',
        cameraIdleHtml: 'Activates after<br>session starts',
        cameraNoDevice: 'Timer Mode<br>(No Camera)',
        statusIdle:     'Standby',
        btnSessionStart:'Start Focus',
        btnSessionEnd:  'End Focus',
        btnResume:      'Resume',
        breakPee:       'Pee',
        breakPoo:       'Poop',
        resultTitle:    "Today's Focus Report",
        statFocus:      'Focus',
        statAway:       'Away',
        statPhone:      'Phone',
        statErosion:    'Erosions',
        btnRestart:     'Restart',
        statFocusScore: 'Focus',
        statAchieve:    'Achieved',
        statAchievedPre:'Achieved',
        countSuffix:    '',
        statGoal:       'Goal',
        accumGrade:     'Cumul. Grade',
        accumFocus:     'Avg. Focus',
        accumTotal:     'Total Study',
        btnDownload:    'Save Card',
        studyQuote:     'Filling the mind is painful, but leaving it empty is miserable.',
        mobileTitle:    'Please use a PC',
        mobileDesc:     'This service requires a webcam and a wide screen. Please open it on a desktop or laptop browser.',
        mobileHint:     'PC · Desktop · Laptop only',
        camDeniedTitle: 'Camera Access Blocked',
        camDeniedBody:  "Click the lock icon in the address bar, set Camera to \"Allow\", then retry",
        camNoDeviceTitle:'No Camera Detected',
        camNoDeviceBody: 'Connect a camera and retry',
        camRetry:       'Retry',
        camDetectHint:  'Detects absence & phone use only',
        toastShortSession: 'Too short — session not recorded.',
      },
      ja: {
        privacyTitle:   'ご安心ください。',
        privacyDesc:    'このサイトのAI監視は、いかなる映像も外部サーバーへ送信しません。すべての処理はあなたのブラウザ内でのみ行われます（Local AI）。',
        aiUsageDesc:    'AIは離席およびスマートフォン使用の検出にのみ使用されます。',
        btnStartApp:    'STUDY WITH ME',
        loadingAI:      'AIモデルを読み込み中...',
        loadingCam:     'カメラ権限をリクエスト中...',
        loadingReady:   '準備完了',
        techTitle1:     'ブラウザ内処理',
        techDesc1:      'TensorFlow.jsを通じて、あなたのCPU/GPUリソースのみを使用します。ネットワークタブを確認してください。外部への映像パケットはゼロです。',
        techTitle2:     '揮発性アーキテクチャ',
        techDesc2:      'ページを離れるかリロードすると、ウェブカメラで検出したすべての情報が即座に消えます。ウェブカメラ映像は保存されません。',
        techTitle3:     '保存される情報',
        techDesc3:      'ブラウザのキャッシュ削除、Safariでの7日間未訪問、端末交換時にデータが削除される場合があります。大切な記録は手動でバックアップしてください。',
        techTitle4:     '匿名の利用統計',
        techDesc4:      'サービスの安定運用と流入経路把握のため、最小限の匿名統計のみが送信されます。カメラ映像・個人情報は含まれません。',
        importBtn:      '記録を読み込む',
        exportBtn:      '記録をバックアップ',
        backupNudge:    '累積記録はブラウザの環境によって消える場合があります。時々バックアップしてください。',
        importError:    'ファイルを読み込めませんでした。正しいバックアップファイルか確認してください。',
        todayAccum:     '本日の累計',
        totalAccum:     '累計',
        totalSection:   'TOTAL',
        progressLabel:  '進捗',
        focusQuality:   '集中力',
        cameraIdleHtml: 'セッション開始後に<br>有効になります',
        cameraNoDevice: 'カメラなし<br>タイマーモード',
        statusIdle:     '待機中',
        btnSessionStart:'集中開始',
        btnSessionEnd:  '集中終了',
        btnResume:      '再開',
        breakPee:       'Pee',
        breakPoo:       'Poop',
        resultTitle:    '本日の集中レポート',
        statFocus:      '集中',
        statAway:       '離席',
        statPhone:      'スマホ',
        statErosion:    '違反',
        btnRestart:     'もう一度',
        statFocusScore: '集中力',
        statAchieve:    '達成率',
        statAchievedPre:'達成',
        countSuffix:    '回',
        statGoal:       '目標',
        accumGrade:     '累計グレード',
        accumFocus:     '平均集中',
        accumTotal:     '総学習',
        btnDownload:    'カード保存',
        studyQuote:     '脳を満たすことは苦痛だが、空っぽでいることは悲惨だ。',
        mobileTitle:    'PCでアクセスしてください',
        mobileDesc:     'このサービスはウェブカメラと広い画面が必要です。デスクトップまたはノートPCのブラウザでアクセスしてください。',
        mobileHint:     'PC · Desktop · Laptop only',
        camDeniedTitle: 'カメラへのアクセスが拒否されました',
        camDeniedBody:  'アドレスバーの鍵アイコンをクリックし「許可」に変更して再試行してください',
        camNoDeviceTitle:'カメラが検出されません',
        camNoDeviceBody: 'カメラを接続して再試行してください',
        camRetry:       '再試行',
        camDetectHint:  '離席・スマホ使用のみ検出',
        toastShortSession: '短すぎるセッションは記録されません。',
      },
    };

    function tr(key) {
      return (STRINGS[currentLang] && STRINGS[currentLang][key]) ?? key;
    }

    function applyTranslations() {
      document.documentElement.lang = currentLang;
      document.querySelectorAll('[data-i18n]').forEach(el => {
        el.textContent = tr(el.dataset.i18n);
      });
      document.querySelectorAll('[data-i18n-html]').forEach(el => {
        el.innerHTML = tr(el.dataset.i18nHtml);
      });
    }

    // ══════════════════════════════════════════════════════════════════════════
    // CONFIG — 내 채널용으로 커스텀할 때 이 블록만 수정하세요
    // ══════════════════════════════════════════════════════════════════════════
    const CONFIG = {
      channelName:    'MUMU STUDY',
      channelUrl:     'https://www.youtube.com/@mumu.records',
      storagePrefix:  'mumuse_',   // 다른 채널로 포크 시 채널명으로 변경 권장

      // ── Focus Strata ────────────────────────────────────────────────────────
      strataSegments:    5,   // 층 수
      strataStepsPerLayer: 10, // 층당 단계 수 (총 50 steps)

      // ── 감지 설정 ────────────────────────────────────────────────────────────
      detectionIntervalMs: 2000,   // AI 감지 주기 (ms)
      personThreshold:     0.5,    // person 클래스 최소 신뢰도
      phoneThreshold:      0.6,    // cell phone 클래스 최소 신뢰도
      minSessionSeconds:   180,    // 이 미만 세션은 저장 없이 무시 (테스트 시 낮게 조정)

      // 포크 시: 자신의 playlists.json Gist URL을 넣거나, 비워두면 아래 playlists 배열을 그대로 사용
      // 원작자 예시: 'https://gist.githubusercontent.com/kibeom-key/d6cc29271e1d195763d278c37a22e17d/raw/playlists.json'
      gistUrl: 'https://gist.githubusercontent.com/kibeom-key/d6cc29271e1d195763d278c37a22e17d/raw/playlists.json',

      playlists: [
        { id: 'MY6Hzxk2P4E', title: 'Ambient',   desc: { ko: '초집중용 스터디 사운드',  en: 'tudy sounds for ultra-focus',    ja: '超集中用スタディサウンド' } },
        { id: 'c4yew6jyUQc', title: 'Lo-Fi/Laid Back', desc: { ko: '나른한 몰입형 Lo-fi 비트', en: 'Laid-back Lo-fi focus beats',    ja: '心地よい没入型Lo-fiビート' } },
        { id: 'DfviQ1qhvcs', title: 'Bossa Nova', desc: { ko: '가벼운 독서용 카페 사운드', en: 'Cafe sounds for light reading', ja: '軽い読書用のカフェサウンド' } }
      ],
    };
    // ══════════════════════════════════════════════════════════════════════════

    // ─── State ────────────────────────────────────────────────────────────────
    let selectedPlaylistId = null;
    let sessionActive      = false;
    let cameraAvailable    = false;
    let cocoModel          = null;

    let timerInterval      = null;
    let detectionInterval  = null;
    let drawLoopId         = null;

    let goalSeconds        = 3600;
    let elapsedSeconds     = 0;
    let breakCards         = [];
    let breakActive        = false;
    let breakInterval      = null;
    let breakRemaining     = 0;
    let focusTime          = 0;
    let awayTime           = 0;
    let phoneTime          = 0;
    let sessionStartTime   = null;  // Date.now() at session start
    let awayCount          = 0;     // away-from-desk incident count
    let phoneCount         = 0;     // phone-use incident count
    let lastPredictions    = [];

    let detectionState     = 'focused'; // 'focused' | 'violation'
    let erosionCount       = 0;
    let missCount          = 0;
    let personScoreHistory = [];
    const HISTORY_N        = 4; // 4 cycles × 2 s = 8 s 슬라이딩 윈도우
    let sirenCtx           = null;
    let sirenGain          = null;

    // ─── DOM refs ─────────────────────────────────────────────────────────────
    const $video  = document.getElementById('webcam-video');
    const $canvas = document.getElementById('webcam-canvas');
    const ctx     = $canvas.getContext('2d');

    // ─── Screen Navigation ────────────────────────────────────────────────────
    function showScreen(name) {
      document.getElementById('screen-intro').style.display = name === 'intro' ? 'flex'  : 'none';
      document.getElementById('screen-study').style.display = name === 'study' ? 'flex'  : 'none';
    }

    // ─── Remote Playlist Loader ───────────────────────────────────────────────
    async function loadRemotePlaylists() {
      if (!CONFIG.gistUrl) return;
      try {
        const url = `${CONFIG.gistUrl}?t=${Date.now()}`;
        const res = await Promise.race([
          fetch(url, { cache: 'no-cache' }),
          new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), 4000))
        ]);
        const data = await res.json();
        if (Array.isArray(data) && data.length > 0) {
          CONFIG.playlists = data;
          console.log('[MumuStudy] 플레이리스트: Gist 로드 완료', data.map(p => p.title));
        }
      } catch (e) {
        console.warn('[MumuStudy] 플레이리스트: Gist fetch 실패, 하드코딩 사용', e.message);
      }
    }

    // ─── Intro Init Flow ──────────────────────────────────────────────────────
    function showCamErrorModal(type) {
      const isDenied = type === 'denied';
      document.getElementById('cam-error-title').textContent =
        tr(isDenied ? 'camDeniedTitle' : 'camNoDeviceTitle');
      document.getElementById('cam-error-body').textContent =
        tr(isDenied ? 'camDeniedBody' : 'camNoDeviceBody');
      document.getElementById('cam-error-retry').textContent = tr('camRetry');
      document.getElementById('cam-error-modal').style.display = '';
    }

    function hideCamErrorModal() {
      document.getElementById('cam-error-modal').style.display = 'none';
    }

    async function initAndGo() {
      await loadRemotePlaylists();
      const btn   = document.getElementById('btn-init');
      const steps = document.getElementById('loading-steps');
      btn.disabled  = true;
      steps.style.display = 'block';

      steps.textContent = tr('loadingAI');
      if (!cocoModel) {
        try { cocoModel = await cocoSsd.load(); } catch (e) { console.warn('COCO-SSD load failed:', e); }
      }

      steps.textContent = tr('loadingCam');
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
        $video.srcObject = stream;
        await new Promise(resolve => { $video.onloadedmetadata = resolve; });
        $canvas.width  = $video.videoWidth  || 320;
        $canvas.height = $video.videoHeight || 240;
        cameraAvailable = true;
        stream.getTracks().forEach(track => {
          track.onended = () => {
            if (sessionActive) endSession();
            else { cameraAvailable = false; showScreen('intro'); }
          };
        });
      } catch (err) {
        const type = (err.name === 'NotFoundError' || err.name === 'DevicesNotFoundError' || err.name === 'NotReadableError')
          ? 'noDevice' : 'denied';
        steps.style.display = 'none';
        btn.disabled = false;
        showCamErrorModal(type);
        return;
      }

      steps.textContent = tr('loadingReady');

      await new Promise(resolve => setTimeout(resolve, 600));

      steps.style.display = 'none';
      btn.disabled = false;

      document.getElementById('timer-display').textContent = '00:00:00';

      renderPlaylistSwitcher();
      updateFocusStrata();
      showScreen('study');
    }

    // ─── Playlist Rendering ───────────────────────────────────────────────────
    // singleton tooltip element appended to body (avoids overflow-x:auto clipping)
    let _plTooltipEl = null;
    function _getPlTooltip() {
      if (!_plTooltipEl) {
        _plTooltipEl = document.createElement('div');
        _plTooltipEl.className = 'pl-tooltip';
        document.body.appendChild(_plTooltipEl);
      }
      return _plTooltipEl;
    }

    function renderPlaylistSwitcher() {
      document.getElementById('playlist-switcher').innerHTML = CONFIG.playlists.map(pl => {
        const raw = pl.desc;
        const desc = raw && typeof raw === 'object' ? (raw[currentLang] || raw.ko || '') : (raw || '');
        return `
          <div onclick="switchPlaylist('${pl.id}')"
            data-pl-desc="${desc.replace(/"/g, '&quot;')}"
            class="pl-card cursor-pointer flex-shrink-0 relative rounded-lg overflow-hidden border transition-all duration-150 active:scale-95
                   ${pl.id === selectedPlaylistId
                     ? 'border-indigo-500 ring-1 ring-indigo-500/40'
                     : 'border-white/10 hover:border-white/30'}"
            style="width:110px">
            <img src="https://img.youtube.com/vi/${pl.id}/mqdefault.jpg" alt="${pl.title}"
              class="w-full object-cover block"
              style="aspect-ratio:16/9">
            <div class="absolute bottom-0 left-0 right-0 px-2 py-1.5"
                 style="background:linear-gradient(to top, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.70) 60%, transparent 100%)">
              <div class="text-xs font-medium text-white/90 truncate leading-tight">${pl.title}</div>
            </div>
          </div>
        `;
      }).join('');

      document.querySelectorAll('.pl-card[data-pl-desc]').forEach(el => {
        el.addEventListener('mouseenter', () => {
          const desc = el.dataset.plDesc;
          if (!desc) return;
          const tt = _getPlTooltip();
          tt.textContent = desc;
          tt.style.setProperty('--arrow-shift', '0px');

          const r = el.getBoundingClientRect();
          const centerX = r.left + r.width / 2;
          tt.style.left = centerX + 'px';
          tt.style.top  = r.top + 'px';
          tt.classList.add('visible');

          // force reflow so getBoundingClientRect reflects actual rendered dimensions
          void tt.offsetWidth;

          // clamp to viewport and counter-shift the arrow
          const tr = tt.getBoundingClientRect();
          const pad = 8;
          let shift = 0;
          if (tr.left < pad) shift = pad - tr.left;
          else if (tr.right > window.innerWidth - pad) shift = (window.innerWidth - pad) - tr.right;
          if (shift !== 0) {
            tt.style.left = (centerX + shift) + 'px';
            tt.style.setProperty('--arrow-shift', (-shift) + 'px');
          }
        });
        el.addEventListener('mouseleave', () => {
          _getPlTooltip().classList.remove('visible');
        });
      });
    }

    function switchPlaylist(id) {
      selectedPlaylistId = id;
      const iframe = document.getElementById('yt-player');
      iframe.src = `https://www.youtube.com/embed/${id}?rel=0&modestbranding=1&enablejsapi=1${sessionActive ? '&autoplay=1' : ''}`;
      document.getElementById('study-quote-panel').classList.add('hidden');
      iframe.classList.remove('hidden');
      renderPlaylistSwitcher();
    }

    // ─── YouTube / Audio Helpers ─────────────────────────────────────────────
    function ytCommand(func) {
      const f = document.getElementById('yt-player');
      if (!f.src) return;
      f.contentWindow.postMessage(JSON.stringify({ event: 'command', func, args: '' }), '*');
    }

    function startSiren() {
      if (sirenCtx) return;
      sirenCtx  = new (window.AudioContext || window.webkitAudioContext)();
      sirenGain = sirenCtx.createGain();
      sirenGain.gain.setValueAtTime(0.25, sirenCtx.currentTime);
      sirenGain.connect(sirenCtx.destination);
      scheduleSiren();
    }
    function scheduleSiren() {
      if (!sirenCtx) return;
      const osc = sirenCtx.createOscillator();
      osc.type = 'sine';
      osc.connect(sirenGain);
      const t = sirenCtx.currentTime;
      osc.frequency.setValueAtTime(880, t);
      osc.frequency.linearRampToValueAtTime(440, t + 0.5);
      osc.start(t);
      osc.stop(t + 0.5);
      osc.onended = scheduleSiren;
    }
    function stopSiren() {
      if (!sirenCtx) return;
      sirenGain.gain.linearRampToValueAtTime(0, sirenCtx.currentTime + 0.2);
      const ctx = sirenCtx;
      sirenCtx = null; sirenGain = null;
      setTimeout(() => ctx.close(), 300);
    }

    // ─── Session Control ──────────────────────────────────────────────────────
    function startSession() {
      if (sessionActive) return;
      sessionActive   = true;
      elapsedSeconds  = 0;
      focusTime       = 0;
      awayTime        = 0;
      phoneTime       = 0;
      erosionCount    = 0;
      awayCount       = 0;
      phoneCount      = 0;
      sessionStartTime = Date.now();
      detectionState  = 'focused';
      lastPredictions = [];
      missCount       = 0;
      personScoreHistory = [];

      const btnStart = document.getElementById('btn-start');
      btnStart.textContent = tr('btnSessionEnd');
      btnStart.dataset.i18n = 'btnSessionEnd';
      btnStart.onclick = endSession;
      btnStart.classList.replace('bg-indigo-600', 'bg-rose-700');
      btnStart.classList.replace('hover:bg-indigo-500', 'hover:bg-rose-600');
      document.getElementById('erosion-count').textContent = '0';
      document.getElementById('goal-selector').style.display = 'none';
      document.getElementById('timer-display').textContent = formatTime(goalSeconds);

      if (typeof gtag !== 'undefined') gtag('event', 'study_session_start');

      startTimer();
      setupBreakCards();

      if (cameraAvailable && cocoModel) {
        document.getElementById('cam-overlay').style.display = 'none';
        setLive(true);
        startDrawLoop();
        startDetectionLoop();
        setCamStatus('focused', 0);
      } else {
        setCamStatus('idle');
      }
    }

    function endSession() {
      if (!sessionActive) return;
      sessionActive = false;
      stopTimer();
      stopDetectionLoop();
      stopDrawLoop();
      setLive(false);
      missCount = 0;
      personScoreHistory = [];
      document.getElementById('timer-card').classList.remove('timer-alert');
      ytCommand('unMute');
      stopSiren();

      if (typeof gtag !== 'undefined') gtag('event', 'study_session_end', { duration_seconds: elapsedSeconds, erosion_count: erosionCount });

      resetStartButton();
      clearBreakState();
      document.getElementById('goal-selector').style.display = '';
      document.getElementById('timer-display').textContent = formatTime(goalSeconds);

      if (elapsedSeconds < CONFIG.minSessionSeconds) {
        resetToStudy();
        const btn = document.getElementById('btn-start');
        const msg = document.createElement('p');
        msg.textContent = tr('toastShortSession');
        msg.className = 'text-sm text-amber-400 text-center';
        btn.replaceWith(msg);
        setTimeout(() => { msg.replaceWith(btn); }, 2500);
        return;
      }
      if (isCameraSession()) {
        saveTodayAccumulated(elapsedSeconds);
      }
      updateFocusStrata();

      showResult();
    }

    function resetStartButton() {
      const btnStart = document.getElementById('btn-start');
      btnStart.textContent = tr('btnSessionStart');
      btnStart.dataset.i18n = 'btnSessionStart';
      btnStart.onclick = startSession;
      btnStart.classList.remove('bg-rose-700', 'bg-emerald-700');
      btnStart.classList.remove('hover:bg-rose-600', 'hover:bg-emerald-600');
      btnStart.classList.add('bg-indigo-600', 'hover:bg-indigo-500');
    }

    function resetToStudy() {
      sessionActive = false;
      stopTimer(); stopDetectionLoop(); stopDrawLoop();
      clearBreakState();
      setLive(false);
      missCount = 0;
      personScoreHistory = [];
      document.getElementById('timer-card').classList.remove('timer-alert');
      ytCommand('unMute');
      stopSiren();

      selectedPlaylistId = null;
      const ytIframe = document.getElementById('yt-player');
      ytIframe.src = '';
      ytIframe.classList.add('hidden');
      document.getElementById('study-quote-panel').classList.remove('hidden');
      renderPlaylistSwitcher();
      document.getElementById('goal-selector').style.display = '';
      document.getElementById('timer-display').textContent = formatTime(goalSeconds);
      resetStartButton();
      document.getElementById('erosion-count').textContent = '0';

      if (!$video.srcObject || !$video.srcObject.active) {
        cameraAvailable = false;
        showScreen('intro');
      } else {
        setCamStatus('idle');
      }

      document.getElementById('screen-result').style.display = 'none';

      awayCount       = 0;
      phoneCount      = 0;
      sessionStartTime = null;
      elapsedSeconds = 0;
      updateFocusStrata();
    }

    // ─── Timer ────────────────────────────────────────────────────────────────
    function startTimer() {
      timerInterval = setInterval(() => {
        elapsedSeconds++;
        const remaining = goalSeconds - elapsedSeconds;
        document.getElementById('timer-display').textContent = formatTime(remaining > 0 ? remaining : 0);
        updateFocusStrata();
        if (elapsedSeconds >= goalSeconds) endSession();
      }, 1000);
    }
    function stopTimer() { clearInterval(timerInterval); timerInterval = null; }

    // ─── Break Cards ─────────────────────────────────────────────────────────
    function setupBreakCards() {
      breakCards = [];
      if (goalSeconds >= 7200)  breakCards.push({ type:'pee', duration:180, used:false });
      if (goalSeconds >= 10800) breakCards.push({ type:'poo', duration:420, used:false });
      renderBreakCards();
      document.getElementById('break-cards').style.display = breakCards.length ? '' : 'none';
    }

    function renderBreakCards() {
      const container = document.getElementById('break-cards');
      container.innerHTML = '';
      breakCards.forEach((card, i) => {
        const btn = document.createElement('button');
        if (card.used) {
          btn.className = 'line-through opacity-40 cursor-not-allowed px-2 py-0.5 rounded-full text-xs bg-white/5 text-gray-500';
        } else {
          btn.className = 'px-2 py-0.5 rounded-full text-xs bg-white/10 text-gray-300 hover:bg-white/20 active:scale-95 transition-all duration-150';
        }
        btn.textContent = tr(card.type === 'pee' ? 'breakPee' : 'breakPoo');
        btn.disabled = card.used || breakActive;
        btn.addEventListener('click', () => useBreakCard(i));
        container.appendChild(btn);
      });
    }

    function useBreakCard(i) {
      if (!sessionActive || breakActive || breakCards[i].used) return;
      breakCards[i].used = true;
      breakActive = true;
      breakRemaining = breakCards[i].duration;
      stopTimer();
      stopDetectionLoop();
      stopDrawLoop();
      const btnStart = document.getElementById('btn-start');
      btnStart.textContent = tr('btnResume');
      btnStart.dataset.i18n = 'btnResume';
      btnStart.onclick = resumeFromBreak;
      btnStart.classList.replace('bg-rose-700', 'bg-emerald-700');
      btnStart.classList.replace('hover:bg-rose-600', 'hover:bg-emerald-600');
      renderBreakCards();
      document.getElementById('break-timer-display').textContent = formatTime(breakRemaining);
      document.getElementById('break-timer-row').style.display = '';
      breakInterval = setInterval(() => {
        breakRemaining--;
        document.getElementById('break-timer-display').textContent = formatTime(breakRemaining > 0 ? breakRemaining : 0);
        if (breakRemaining <= 0) resumeFromBreak();
      }, 1000);
    }

    function resumeFromBreak() {
      clearInterval(breakInterval); breakInterval = null; breakActive = false;
      document.getElementById('break-timer-row').style.display = 'none';
      const btnStart = document.getElementById('btn-start');
      btnStart.textContent = tr('btnSessionEnd');
      btnStart.dataset.i18n = 'btnSessionEnd';
      btnStart.onclick = endSession;
      btnStart.classList.replace('bg-emerald-700', 'bg-rose-700');
      btnStart.classList.replace('hover:bg-emerald-600', 'hover:bg-rose-600');
      renderBreakCards();
      startTimer();
      if (cameraAvailable && cocoModel) { startDrawLoop(); startDetectionLoop(); }
    }

    function clearBreakState() {
      clearInterval(breakInterval); breakInterval = null;
      breakActive = false; breakRemaining = 0; breakCards = [];
      document.getElementById('break-timer-row').style.display = 'none';
      document.getElementById('break-cards').style.display = 'none';
    }

    function formatTime(s) {
      return [Math.floor(s / 3600), Math.floor((s % 3600) / 60), s % 60]
        .map(n => String(n).padStart(2, '0')).join(':');
    }
    function timeToSeconds(str) {
      if (!str || str === '--:--:--') return 0;
      const [h, m, s] = str.split(':').map(Number);
      return h * 3600 + m * 60 + s;
    }

    // ─── Focus Strata ─────────────────────────────────────────────────────────
    function getTodayKey() {
      return new Date().toISOString().slice(0, 10);
    }

    function getTodayAccumulated() {
      const p = CONFIG.storagePrefix;
      if (localStorage.getItem(p + 'today_date') !== getTodayKey()) return 0;
      return parseInt(localStorage.getItem(p + 'today_seconds') || '0');
    }

    function isCameraSession() {
      return focusTime + awayTime + phoneTime > 0;
    }

    function getOverallFocusQuality() {
      const p       = CONFIG.storagePrefix;
      const total   = parseInt(localStorage.getItem(p + 'total_seconds')         || '0');
      const unfocus = parseInt(localStorage.getItem(p + 'total_unfocus_seconds') || '0');
      if (total === 0) return null;
      return parseFloat(((total - unfocus) / total * 100).toFixed(2));
    }

    function getFocusGrade(pct) {
      if (pct === null) return null;
      if (pct >= 90) return { emoji: '🔮', tier: 'MASTER',  color: 'text-purple-400' };
      if (pct >= 78) return { emoji: '💎', tier: 'DIAMOND', color: 'text-blue-400'   };
      if (pct >= 65) return { emoji: '🌟', tier: 'GOLD',    color: 'text-yellow-400' };
      if (pct >= 50) return { emoji: '🥈', tier: 'SILVER',  color: 'text-gray-300'   };
      return               { emoji: '🥉', tier: 'BRONZE',  color: 'text-amber-600'  };
    }

    function getSessionCount() {
      return parseInt(localStorage.getItem(CONFIG.storagePrefix + 'session_count') || '0');
    }

    function getTotalFocusSeconds() {
      const p = CONFIG.storagePrefix;
      const total   = parseInt(localStorage.getItem(p + 'total_seconds')         || '0');
      const unfocus = parseInt(localStorage.getItem(p + 'total_unfocus_seconds') || '0');
      return Math.max(0, total - unfocus);
    }

    function saveSymbolIndex(idx) {
      localStorage.setItem(CONFIG.storagePrefix + 'last_symbol_index', String(idx));
    }

    function getSavedSymbolIndex() {
      const v = localStorage.getItem(CONFIG.storagePrefix + 'last_symbol_index');
      return v !== null ? parseInt(v) : -1;
    }

    function saveTodayAccumulated(additionalSeconds) {
      const p = CONFIG.storagePrefix;
      const current = getTodayAccumulated();
      localStorage.setItem(p + 'today_date', getTodayKey());
      localStorage.setItem(p + 'today_seconds', String(current + additionalSeconds));
      const prevTotal = parseInt(localStorage.getItem(p + 'total_seconds') || '0');
      localStorage.setItem(p + 'total_seconds', String(prevTotal + additionalSeconds));
      const prevUnfocus = parseInt(localStorage.getItem(p + 'total_unfocus_seconds') || '0');
      localStorage.setItem(p + 'total_unfocus_seconds', String(prevUnfocus + awayTime + phoneTime));

      // session number accumulation
      const sc = getSessionCount();
      localStorage.setItem(p + 'session_count', String(sc + 1));

    }

    function exportData() {
      const p = CONFIG.storagePrefix;
      const keyNames = [
        'today_date', 'today_seconds', 'total_seconds',
        'total_unfocus_seconds',
        'session_count', 'last_symbol_index'
      ];
      const data = {};
      keyNames.forEach(k => {
        const val = localStorage.getItem(p + k);
        if (val !== null) data[p + k] = val;
      });

      const backup = {
        _meta: {
          app: 'MUMU STUDY',
          version: 1,
          exportedAt: new Date().toISOString(),
          note: {
            ko: '이 파일은 MUMU STUDY 앱의 공부 기록 백업입니다. 앱에서 \'기록 불러오기\'로 복원할 수 있어요.',
            en: 'This is a backup of your MUMU STUDY records. Restore it using \'Import Records\' in the app.',
            ja: 'このファイルはMUMU STUDYの学習記録バックアップです。アプリの「記録を読み込む」から復元できます。'
          }
        },
        _guide: {
          mumuse_today_date:            "Today's date (YYYY-MM-DD). Resets today_seconds to 0 if date differs.",
          mumuse_today_seconds:         'Accumulated study seconds today.',
          mumuse_total_seconds:         'All-time total study seconds (timer-based, breaks excluded).',
          mumuse_total_unfocus_seconds: 'All-time unfocused seconds (away + phone). Focus = total - unfocus.',
          mumuse_session_count:         'Total completed sessions.',
          mumuse_last_symbol_index:     'Last result card symbol index (internal use).'
        },
        data
      };

      const blob = new Blob([JSON.stringify(backup, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'mumuse-backup.json';
      a.click();
      URL.revokeObjectURL(url);
    }

    function importData(file) {
      if (!file) return;
      const reader = new FileReader();
      reader.onload = function(e) {
        try {
          const backup = JSON.parse(e.target.result);
          if (!backup.data || typeof backup.data !== 'object') throw new Error('invalid');
          const validKeys = Object.keys(backup.data).filter(k => k.startsWith(CONFIG.storagePrefix));
          if (validKeys.length === 0) throw new Error('no valid keys');
          validKeys.forEach(k => localStorage.setItem(k, backup.data[k]));
          location.reload();
        } catch (_) {
          const errEl = document.getElementById('import-error');
          if (errEl) {
            errEl.textContent = tr('importError');
            errEl.classList.remove('hidden');
          }
        }
      };
      reader.readAsText(file);
    }

    function initStrataBlocks() {
      const container = document.getElementById('strata-bars');
      container.innerHTML = '';
      const layers = CONFIG.strataSegments;        // 5
      const steps  = CONFIG.strataStepsPerLayer;   // 10
      for (let layer = layers - 1; layer >= 0; layer--) {
        const rowEl = document.createElement('div');
        rowEl.className = 'flex gap-0.5';
        for (let s = 0; s < steps; s++) {
          const el = document.createElement('div');
          el.id = `step-${layer * steps + s}`;
          el.className = 'flex-1 h-3.5 rounded-sm';
          el.style.backgroundColor = 'rgba(99,102,241,0.08)';
          rowEl.appendChild(el);
        }
        container.appendChild(rowEl);
      }
    }

    function updateFocusStrata() {
      const session    = elapsedSeconds;   // current session only — for blocks and %
      const todayTotal = getTodayAccumulated() + elapsedSeconds;
      const totalSteps = CONFIG.strataSegments * CONFIG.strataStepsPerLayer; // 50
      const secsPerStep = goalSeconds / totalSteps;
      const done       = Math.min(Math.floor(session / secsPerStep), totalSteps);
      const pct        = Math.min(Math.floor((session / goalSeconds) * 100), 100);

      document.getElementById('strata-label').textContent = `${tr('progressLabel')} ${pct}%`;

      const h = Math.floor(todayTotal / 3600);
      const m = Math.floor((todayTotal % 3600) / 60);
      document.getElementById('strata-today').textContent = `${h}h ${m}m`;

      const p = CONFIG.storagePrefix;
      const allSecs = parseInt(localStorage.getItem(p + 'total_seconds') || '0') + elapsedSeconds;
      const th = Math.floor(allSecs / 3600);
      const tm = Math.floor((allSecs % 3600) / 60);
      document.getElementById('strata-total').textContent = `${th}h ${tm}m`;

      for (let i = 0; i < totalSteps; i++) {
        const el = document.getElementById(`step-${i}`);
        if (!el) continue;
        const opacity = i < done
          ? (0.15 + (i / (totalSteps - 1)) * 0.85).toFixed(2)
          : '0.08';
        el.style.backgroundColor = `rgba(99,102,241,${opacity})`;
      }

      const q = getOverallFocusQuality();
      const g = getFocusGrade(q);
      if (g) {
        document.getElementById('strata-grade-emoji').textContent = g.emoji;
        const tierEl = document.getElementById('strata-grade-tier');
        tierEl.textContent = g.tier;
        tierEl.className   = `text-xs font-bold tracking-widest ${g.color}`;
        document.getElementById('strata-grade-pct').textContent = `${tr('focusQuality')} ${q.toFixed(2)}%`;
      } else {
        document.getElementById('strata-grade-emoji').textContent = '—';
        document.getElementById('strata-grade-tier').textContent  = '';
        document.getElementById('strata-grade-pct').textContent   = '';
      }
    }

    // ─── Webcam Draw Loop ─────────────────────────────────────────────────────
    function startDrawLoop() {
      (function draw() {
        if (!sessionActive) return;
        ctx.drawImage($video, 0, 0, $canvas.width, $canvas.height);
        drawBoxes(lastPredictions);
        drawLoopId = requestAnimationFrame(draw);
      })();
    }
    function stopDrawLoop() {
      if (drawLoopId) cancelAnimationFrame(drawLoopId);
      drawLoopId = null;
      ctx.clearRect(0, 0, $canvas.width, $canvas.height);
    }

    function drawHUDBox(x, y, w, h, color) {
      // semi-transparent fill
      ctx.save();
      ctx.globalAlpha = 0.10;
      ctx.fillStyle = color;
      ctx.fillRect(x, y, w, h);
      ctx.restore();

      // scan line
      ctx.save();
      ctx.globalAlpha = 0.08;
      ctx.fillStyle = color;
      ctx.fillRect(x, y + (Date.now() / 8) % h, w, 24);
      ctx.restore();

      // glow border
      ctx.save();
      ctx.strokeStyle = color;
      ctx.lineWidth = 1;
      ctx.shadowColor = color;
      ctx.shadowBlur = 12;
      ctx.strokeRect(x + 0.5, y + 0.5, w - 1, h - 1);
      ctx.shadowBlur = 0;
      ctx.restore();

      // corner brackets
      const arm = Math.min(w, h) * 0.14;
      ctx.save();
      ctx.strokeStyle = color;
      ctx.lineWidth = 3;
      ctx.lineCap = 'square';
      ctx.shadowColor = color;
      ctx.shadowBlur = 16;
      ctx.beginPath();
      ctx.moveTo(x, y + arm);           ctx.lineTo(x, y);         ctx.lineTo(x + arm, y);
      ctx.moveTo(x + w - arm, y);       ctx.lineTo(x + w, y);     ctx.lineTo(x + w, y + arm);
      ctx.moveTo(x, y + h - arm);       ctx.lineTo(x, y + h);     ctx.lineTo(x + arm, y + h);
      ctx.moveTo(x + w - arm, y + h);   ctx.lineTo(x + w, y + h); ctx.lineTo(x + w, y + h - arm);
      ctx.stroke();
      ctx.shadowBlur = 0;
      ctx.restore();
    }

    function drawBoxes(preds) {
      preds.forEach(({ class: cls, score, bbox: [x, y, w, h] }) => {
        const isPhone  = cls === 'cell phone';
        const isPerson = cls === 'person';

        const color = isPhone  ? '#ef4444'
                    : isPerson ? '#00d4ff'
                    :            '#6b7280';

        drawHUDBox(x, y, w, h, color);

        // text outside box, above — mirror fix for CSS scaleX(-1)
        const label = `${(isPhone ? 'PHONE' : cls.toUpperCase())}  ${Math.round(score * 100)}%`;
        const labelY = y > 14 ? y - 5 : y + h + 14;
        ctx.save();
        ctx.translate($canvas.width, 0);
        ctx.scale(-1, 1);
        ctx.font = '11px monospace';
        ctx.fillStyle = color;
        ctx.shadowColor = color;
        ctx.shadowBlur = 6;
        ctx.textAlign = 'left';
        ctx.fillText(label, $canvas.width - x - w + 4, labelY);
        ctx.restore();
      });
    }

    // ─── Detection Loop ───────────────────────────────────────────────────────
    function startDetectionLoop() {
      detectionInterval = setInterval(async () => {
        if (!sessionActive || !cocoModel) return;
        try {
          lastPredictions = await cocoModel.detect($video);
          processDetection(lastPredictions);
        } catch (_) {}
      }, CONFIG.detectionIntervalMs);
    }
    function stopDetectionLoop() {
      clearInterval(detectionInterval);
      detectionInterval = null;
      lastPredictions   = [];
    }

    function processDetection(preds) {
      const personPredRaw = preds.find(p => p.class === 'person');
      const rawScore      = personPredRaw ? personPredRaw.score : 0;

      personScoreHistory.push(rawScore);
      if (personScoreHistory.length > HISTORY_N) personScoreHistory.shift();
      const smoothedMax = Math.max(...personScoreHistory);

      const hasPerson  = smoothedMax >= CONFIG.personThreshold;
      const phonePred  = preds.find(p => p.class === 'cell phone' && p.score >= CONFIG.phoneThreshold);
      const hasPhone   = !!phonePred;
      const personPred = hasPerson ? personPredRaw : undefined;

      if (hasPerson) missCount = 0;
      else           missCount++;
      const isAway      = missCount >= 3; // 3회 연속 미감지 = 6 s (스무딩 적용 후)
      const isViolation = hasPhone || isAway;

      // Count one erosion per incident (state transition: focused → violation)
      if (isViolation && detectionState === 'focused') {
        erosionCount++;
        if (hasPhone) phoneCount++;
        else          awayCount++;
        detectionState = 'violation';
        document.getElementById('erosion-count').textContent = erosionCount;
      } else if (!isViolation && detectionState === 'violation') {
        detectionState = 'focused';
      }

      // Timer card blink on violation
      const card = document.getElementById('timer-card');
      if (isViolation) card.classList.add('timer-alert');
      else             card.classList.remove('timer-alert');

      ytCommand(isViolation ? 'mute' : 'unMute');
      if (isViolation) startSiren();
      else             stopSiren();

      // Track time splits for result screen
      if (hasPhone)       phoneTime += 2;
      else if (hasPerson) focusTime += 2;
      else                awayTime  += 2;

      // Update cam status display
      if (hasPhone)            setCamStatus('phone',   phonePred.score);
      else if (hasPerson)      setCamStatus('focused', personPred.score);
      else if (isAway)         setCamStatus('away',    0);
      else                     setCamStatus('focused', personPred?.score ?? 0);
    }

    // ─── Status Display ───────────────────────────────────────────────────────
    function setLive(active) {
      document.getElementById('live-dot').className =
        `w-1.5 h-1.5 rounded-full ${active ? 'bg-emerald-400 animate-pulse' : 'bg-gray-600'}`;
    }

    function setCamStatus(state, score = 0) {
      const badge = document.getElementById('status-badge');
      const map = {
        focused: { t: 'FOCUSED', cls: 'mono text-xs px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-400' },
        phone:   { t: 'PHONE',   cls: 'mono text-xs px-2.5 py-1 rounded-full bg-red-500/20 text-red-400'         },
        away:    { t: 'AWAY',    cls: 'mono text-xs px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-400'     },
        idle:    { t: 'Standby',        cls: 'mono text-xs px-2.5 py-1 rounded-full bg-gray-800 text-gray-500'   },
      };
      const s = map[state] || map.idle;
      badge.textContent = s.t;
      badge.className   = s.cls;
    }

    // ─── Card Symbols & Utils ─────────────────────────────────────────────────
    const CARD_SYMBOLS = [
      { name:'sword',    path:'M14.5 17.5L3 6V3h3l11.5 11.5M13 19l6-6M16 16l4 4M19 21l2-2' },
      { name:'shield',   path:'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z' },
      { name:'crown',    path:'M2 20h20M4 20L2 8l5 4 5-8 5 8 5-4-2 12' },
      { name:'heart',    path:'M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z' },
      { name:'bolt',     path:'M13 2 3 14h9l-1 8 10-12h-9l1-8z' },
      { name:'flame',    path:'M12 2a7 7 0 0 1 7 7c0 4-3 6-4.5 8.5S12 22 12 22s-1-2-2.5-4.5S5 13 5 9a7 7 0 0 1 7-7z' },
      { name:'gem',      path:'M12 2l10 7-3 12H5L2 9z M2 9h20 M12 2L5 21 M12 2l7 19' },
      { name:'star',     path:'M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z' },
      { name:'moon',     path:'M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z' },
      { name:'eye',      path:'M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z' },
      { name:'key',      path:'M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4' },
      { name:'anchor',   path:'M12 8a4 4 0 1 0 0-8 4 4 0 0 0 0 8zm0 0v14M5 12H2a10 10 0 0 0 20 0h-3' },
      { name:'feather',  path:'M20.24 12.24a6 6 0 0 0-8.49-8.49L5 10.5V19h8.5zM16 8 2 22M17.5 15H9' },
      { name:'hourglass',path:'M5 22h14M5 2h14M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2' },
      { name:'compass',  path:'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM16.24 7.76l-2.12 6.36-6.36 2.12 2.12-6.36 6.36-2.12z' },
      { name:'infinity', path:'M12 12c-2-2.5-4-4-6-4a4 4 0 0 0 0 8c2 0 4-1.5 6-4zm0 0c2 2.5 4 4 6 4a4 4 0 0 0 0-8c-2 0-4 1.5-6 4z' },
      { name:'target',   path:'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM12 13a1 1 0 1 0 0-2 1 1 0 0 0 0 2z' },
      { name:'mountain', path:'M3 20 21 20 12 4zM8.5 20 12 10l3.5 10' },
      { name:'atom',     path:'M12 12m-2 0a2 2 0 1 0 4 0 2 2 0 1 0-4 0 M12 12m-10 0a10 4 0 1 0 20 0 10 4 0 1 0-20 0 M12 12m-10 0a10 4 0 1 0 20 0 10 4 0 1 0-20 0' },
      { name:'spiral',   path:'M12 3a9 9 0 0 1 0 18A7 7 0 0 1 12 5a5 5 0 0 1 0 10 3 3 0 0 1 0-6' },
    ];

    function pickSymbol() {
      return CARD_SYMBOLS[Math.floor(Math.random() * CARD_SYMBOLS.length)];
    }

    function renderSymbol(sym, color, size = 36) {
      return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none"
        stroke="${color}" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">
        <path d="${sym.path}"/>
      </svg>`;
    }

    function formatSessionDate(ts) {
      const d = new Date(ts);
      const y = d.getFullYear();
      const m = String(d.getMonth() + 1).padStart(2, '0');
      const day = String(d.getDate()).padStart(2, '0');
      return `${y}·${m}·${day}`;
    }

    function formatSessionTime(ts) {
      const d = new Date(ts);
      const h = String(d.getHours()).padStart(2, '0');
      const min = String(d.getMinutes()).padStart(2, '0');
      return `${h}:${min}`;
    }

    function formatDuration(seconds) {
      if (seconds <= 0) return '0S';
      const h = Math.floor(seconds / 3600);
      const m = Math.floor((seconds % 3600) / 60);
      const s = seconds % 60;
      if (h > 0) return m > 0 ? `${h}H ${m}M` : `${h}H`;
      if (m > 0) return s > 0 ? `${m}M ${s}S` : `${m}M`;
      return `${s}S`;
    }

    // ─── Card Grade System ────────────────────────────────────────────────────
    const CARD_GRADES = {
      SS: { grade:'SS', name:'PLATINUM', rarity:'PLATINUM', dots:3,
            border:'linear-gradient(135deg,#e0f2fe,#bae6fd,#e0f2fe,#7dd3fc,#bae6fd)',
            frame:'linear-gradient(160deg,#001a2e,#000d1a,#001525)',
            accent:'125,211,252', glowMin:0.25, glowMax:0.65,
            innerMin:0.15, innerMax:0.40 },
      S:  { grade:'S',  name:'GOLD',     rarity:'LEGENDARY', dots:3,
            border:'linear-gradient(135deg,#f59e0b,#fbbf24,#fde68a,#fbbf24,#f59e0b)',
            frame:'linear-gradient(160deg,#1e1300,#0f0a00,#1c1200)',
            accent:'251,191,36', glowMin:0.15, glowMax:0.55,
            innerMin:0.12, innerMax:0.35 },
      A:  { grade:'A',  name:'INDIGO',   rarity:'EPIC', dots:2,
            border:'linear-gradient(135deg,#6366f1,#818cf8,#a5b4fc,#818cf8,#4f46e5)',
            frame:'linear-gradient(160deg,#0a0b1e,#06071a,#090a1c)',
            accent:'99,102,241', glowMin:0.15, glowMax:0.50,
            innerMin:0.10, innerMax:0.30 },
      B:  { grade:'B',  name:'VIOLET',   rarity:'RARE', dots:2,
            border:'linear-gradient(135deg,#a855f7,#c084fc,#e879f9,#c084fc,#9333ea)',
            frame:'linear-gradient(160deg,#0e0818,#080514,#0c0718)',
            accent:'168,85,247', glowMin:0.15, glowMax:0.50,
            innerMin:0.10, innerMax:0.30 },
      C:  { grade:'C',  name:'EMERALD',  rarity:'UNCOMMON', dots:1,
            border:'linear-gradient(135deg,#10b981,#34d399,#6ee7b7,#34d399,#059669)',
            frame:'linear-gradient(160deg,#011a0e,#010f08,#011508)',
            accent:'16,185,129', glowMin:0.12, glowMax:0.45,
            innerMin:0.08, innerMax:0.25 },
      D:  { grade:'D',  name:'SLATE',    rarity:'COMMON', dots:1,
            border:'linear-gradient(135deg,#64748b,#94a3b8,#cbd5e1,#94a3b8,#475569)',
            frame:'linear-gradient(160deg,#0c0f12,#080b0e,#0b0e11)',
            accent:'100,116,139', glowMin:0.08, glowMax:0.28,
            innerMin:0.05, innerMax:0.15 },
    };

    function getCardGrade(achievementPct) {
      if (achievementPct >= 100) return CARD_GRADES.SS;
      if (achievementPct >= 90)  return CARD_GRADES.S;
      if (achievementPct >= 75)  return CARD_GRADES.A;
      if (achievementPct >= 60)  return CARD_GRADES.B;
      if (achievementPct >= 40)  return CARD_GRADES.C;
      return CARD_GRADES.D;
    }

    function applyCardGrade(achievementPct, focusPct) {
      const g = getCardGrade(achievementPct);
      const t = Math.min(1, Math.max(0, focusPct / 100));
      const lerp = (a, b) => a + (b - a) * t;

      const glowOpacity  = lerp(g.glowMin,  g.glowMax).toFixed(3);
      const innerOpacity = lerp(g.innerMin, g.innerMax).toFixed(3);

      const container = document.getElementById('screen-result-inner');
      const card      = document.getElementById('result-card');
      [container, card].forEach(el => {
        el.style.setProperty('--accent',        g.accent);
        el.style.setProperty('--glow-opacity',  glowOpacity);
        el.style.setProperty('--inner-opacity', innerOpacity);
      });

      const outer = document.getElementById('rc-outer');
      outer.style.background = g.border;
      outer.style.boxShadow  =
        `0 0 ${Math.round(lerp(16, 40))}px rgba(${g.accent},${glowOpacity}),` +
        `0 12px 40px rgba(0,0,0,.7)`;

      const frame = document.getElementById('rc-frame');
      frame.style.background = g.frame;

      document.getElementById('rc-grade').textContent      = g.grade;
      document.getElementById('rc-grade-name').textContent  = g.name;
      document.getElementById('rc-rarity').textContent      = g.rarity;

      const dotsEl = document.getElementById('rc-dots');
      dotsEl.textContent = '●'.repeat(g.dots) + '○'.repeat(3 - g.dots);
    }

    // ─── Ring Canvas ─────────────────────────────────────────────────────────
    function drawRingCanvas(achievePct, focusPct, accentRGB) {
      const canvas = document.getElementById('rc-ring-canvas');
      const dpr = Math.ceil(window.devicePixelRatio || 2);
      const size = canvas.getBoundingClientRect().width || 141;
      canvas.width  = size * dpr;
      canvas.height = size * dpr;
      const ctx = canvas.getContext('2d');
      ctx.scale(dpr, dpr);

      const sf = size / 108;
      const cx = size / 2, cy = size / 2;
      const outerR = 46 * sf, innerR = 32 * sf;
      const outerW = 7 * sf, innerW = 5 * sf;

      ctx.beginPath(); ctx.arc(cx, cy, outerR, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(${accentRGB},0.10)`; ctx.lineWidth = outerW; ctx.lineCap = 'butt'; ctx.stroke();

      ctx.beginPath(); ctx.arc(cx, cy, innerR, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(${accentRGB},0.08)`; ctx.lineWidth = innerW; ctx.lineCap = 'butt'; ctx.stroke();

      const start = -Math.PI / 2;

      if (achievePct > 0) {
        ctx.beginPath();
        ctx.arc(cx, cy, outerR, start, start + (achievePct / 100) * Math.PI * 2);
        ctx.strokeStyle = `rgba(${accentRGB},0.95)`;
        ctx.lineWidth = outerW; ctx.lineCap = 'round'; ctx.stroke();
      }

      if (focusPct > 0) {
        ctx.beginPath();
        ctx.arc(cx, cy, innerR, start, start + (focusPct / 100) * Math.PI * 2);
        ctx.strokeStyle = `rgba(${accentRGB},0.65)`;
        ctx.lineWidth = innerW; ctx.lineCap = 'round'; ctx.stroke();
      }
    }

    // ─── Result Screen ────────────────────────────────────────────────────────
    function showResult() {
      // ── 1. 계산 ──
      const achievePct = goalSeconds > 0
        ? Math.min(100, Math.round(elapsedSeconds / goalSeconds * 100))
        : 0;
      const detectedTotal = focusTime + awayTime + phoneTime;
      const focusPct = detectedTotal > 0
        ? Math.round(focusTime / detectedTotal * 100)
        : 0;

      // ── 2. 등급·색상 적용 ──
      applyCardGrade(achievePct, focusPct);

      // ── 3. 심볼 ──
      const sym = pickSymbol();
      const accentColor = `rgba(${getCardGrade(achievePct).accent}, 0.8)`;
      const symSize = goalSeconds >= 10800 ? 58 : goalSeconds >= 7200 ? 46 : 36;
      document.getElementById('rc-center-symbol').innerHTML = renderSymbol(sym, accentColor, symSize);

      // ── 4. 헤더 ──
      const startTs  = sessionStartTime || Date.now() - elapsedSeconds * 1000;
      const endTs    = startTs + elapsedSeconds * 1000;
      document.getElementById('rc-date').textContent =
        formatSessionDate(startTs);
      document.getElementById('rc-time').textContent =
        `${formatSessionTime(startTs)} → ${formatSessionTime(endTs)}`;

      // ── 5. 데이터 링 ──
      document.getElementById('rc-achieve-pct').textContent = achievePct + '%';
      document.getElementById('rc-focus-pct').textContent   = focusPct  + '%';

      const accentRGB = getCardGrade(achievePct).accent;
      drawRingCanvas(achievePct, focusPct, accentRGB);

      // ── 6. 세션 스탯 ──
      document.getElementById('rc-goal').textContent     = formatDuration(goalSeconds);
      document.getElementById('rc-achieved').textContent = formatDuration(elapsedSeconds);
      document.getElementById('rc-achieved-label').textContent =
        `${tr('statAchievedPre')} ${achievePct}%`;

      const sfx = tr('countSuffix');
      const awayStr  = awayCount  > 0
        ? `${awayCount}${sfx} · ${formatDuration(awayTime)}`  : `0${sfx}`;
      const phoneStr = phoneCount > 0
        ? `${phoneCount}${sfx} · ${formatDuration(phoneTime)}` : `0${sfx}`;
      document.getElementById('rc-away').textContent  = awayStr;
      document.getElementById('rc-phone').textContent = phoneStr;

      // ── 7. 누적 데이터 ──
      const sessionCount   = getSessionCount();
      const totalFocusSec  = getTotalFocusSeconds();
      const totalSec       = parseInt(
        localStorage.getItem(CONFIG.storagePrefix + 'total_seconds') || '0');

      const accumFocusPct = totalSec > 0
        ? Math.round(totalFocusSec / totalSec * 100) : focusPct;
      const accumGrade = getCardGrade(accumFocusPct);

      document.getElementById('rc-accum-grade').textContent =
        `${accumGrade.grade} · ${accumGrade.name}`;
      document.getElementById('rc-accum-focus').textContent = accumFocusPct + '%';
      document.getElementById('rc-accum-total').textContent =
        formatDuration(totalSec);

      // ── 8. 푸터 ──
      document.getElementById('rc-session-num').textContent =
        `SESSION #${sessionCount}`;

      // ── 9. 화면 표시 ──
      document.getElementById('screen-result').style.display = 'flex';
    }

    async function downloadCard() {
      const card = document.getElementById('result-card');
      const sessionCount = getSessionCount();

      try {
        const canvas = await html2canvas(card, {
          scale: 3,
          backgroundColor: null,
          useCORS: true,
          logging: false,
        });
        const link = document.createElement('a');
        link.download = `${CONFIG.storagePrefix}session-${sessionCount}.png`;
        link.href = canvas.toDataURL('image/png');
        link.click();
      } catch (err) {
        console.error('Card download failed:', err);
      }
    }

    // ─── Init ─────────────────────────────────────────────────────────────────
    document.getElementById('attribution-link').href = CONFIG.channelUrl;
    document.title = CONFIG.channelName;
    document.querySelectorAll('[data-channel-name]').forEach(el => el.textContent = CONFIG.channelName);
    applyTranslations();

    const isMobile = /Android|iPhone|iPad|iPod|webOS|BlackBerry|Windows Phone/i.test(navigator.userAgent);
    if (isMobile) {
      document.getElementById('screen-intro').style.display = 'none';
      document.getElementById('screen-mobile').style.display = 'flex';
    }

    initStrataBlocks();
    updateFocusStrata();

    document.querySelectorAll('.goal-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        if (sessionActive) return;
        goalSeconds = parseInt(btn.dataset.seconds);
        document.querySelectorAll('.goal-btn').forEach(b => {
          b.classList.remove('bg-indigo-600', 'text-white');
          b.classList.add('bg-white/10', 'text-gray-400');
        });
        btn.classList.remove('bg-white/10', 'text-gray-400');
        btn.classList.add('bg-indigo-600', 'text-white');
        document.getElementById('timer-display').textContent = formatTime(goalSeconds);
        updateFocusStrata();
      });
    });

    if (!isMobile) showScreen('intro');
