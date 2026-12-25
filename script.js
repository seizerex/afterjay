// ПРАВИЛЬНЫЙ ПАРОЛЬ

const correctPassword = "0517";

// ВВЕДЁННЫЙ ПАРОЛЬ

let enteredPassword = "";


// НАЖАТИЕ НА ЦИФРУ

function pressNumber(number) {

  // Не больше четырёх цифр

  if (enteredPassword.length >= 4) {
    return;
  }

  enteredPassword += String(number);

  updateDots();

  // Когда введены все четыре цифры,
  // проверяем пароль

  if (enteredPassword.length === 4) {

    setTimeout(checkPassword, 200);

  }

}


// ОБНОВЛЕНИЕ КРУЖОЧКОВ

function updateDots() {

  for (let i = 1; i <= 4; i++) {

    const dot = document.getElementById("dot" + i);

    if (i <= enteredPassword.length) {
      dot.classList.add("filled");
    } else {
      dot.classList.remove("filled");
    }

  }

}


// ПРОВЕРКА ПАРОЛЯ

function checkPassword() {
  if (enteredPassword === correctPassword) {
    const lockScreen = document.getElementById("lockScreen");
    const homeScreen = document.getElementById("homeScreen");

    // Показываем главный экран и запускаем анимацию
    homeScreen.classList.remove("hidden");
    homeScreen.classList.add("appearing");

    // Запускаем исчезновение экрана блокировки
    lockScreen.classList.add("leaving");

    // Убираем экран блокировки после завершения анимации
    setTimeout(() => {
      lockScreen.classList.add("hidden");
      lockScreen.classList.remove("leaving");
      homeScreen.classList.remove("appearing");
    }, 550);

  } else {
    document.getElementById("error").textContent = "Неверный пароль";
    enteredPassword = "";
    updateDots();
  }
}


// УДАЛЕНИЕ ПОСЛЕДНЕЙ ЦИФРЫ

function deleteNumber() {

  enteredPassword = enteredPassword.slice(0, -1);

  updateDots();

  document.getElementById("error")
    .textContent = "";

}

function openApp(name) {
  document.getElementById("homeScreen").classList.add("hidden");

  const appScreen = document.getElementById("appScreen");

  appScreen.classList.remove("hidden");
  appScreen.classList.toggle("camera-mode", name === "camera");
  appScreen.classList.toggle("messages-mode", name === "messages");

  // Для приложений со светлым фоном
  const lightApps = ["messages", "calls", "notes", "translator", "bank", "browser", "gallery"];

  appScreen.classList.toggle("light-background", lightApps.includes(name));

  showApp(name);
}

function goHome() {
  const appScreen = document.getElementById("appScreen");

  appScreen.classList.add("hidden");
  appScreen.classList.remove(
    "camera-mode",
    "messages-mode",
    "light-background"
  );

  document.getElementById("homeScreen").classList.remove("hidden");
}

// ОТОБРАЖЕНИЕ ПРИЛОЖЕНИЙ

function showApp(name) {
  const content = document.getElementById("appContent");

  content.innerHTML = "";

  switch (name) {

    // СООБЩЕНИЯ
    case "messages":
  content.innerHTML = `
    <div class="messages-page">

      <header class="messages-header">
        <h2>Чаты</h2>

        <div class="messages-actions">
          <button aria-label="Поиск">⌕</button>
        </div>
      </header>

      <div class="chat-list">
        ${phoneData.chats.map((chat, index) => {
          const lastMessage = chat.messages[chat.messages.length - 1];
const previewText = !lastMessage
  ? ""
  : Array.isArray(lastMessage)
    ? lastMessage[1]
    : (lastMessage.text || lastMessage.caption || "Медиа");
          return `
            <button class="chat-row" onclick="openChat(${index})">

              <img class="chat-avatar" src="${chat.avatar}" alt="">

              <div class="chat-info">
                <div class="chat-name">${chat.name}</div>
                <div class="chat-preview">${previewText}</div>
              </div>

              <div class="chat-row-right">
  <div class="chat-date">${chat.date || "Сегодня"}</div>

  ${chat.unread
    ? `<span class="unknown-unread-dot"></span>`
    : ""}
</div>

            </button>
          `;
        }).join("")}
      </div>

      <nav class="messages-bottom-nav">
        <button aria-label="Профиль">
          <img src="assets/user.jpg" alt="">
        </button>

        <button aria-label="Ещё">•••</button>
      </nav>

    </div>
  `;
  break;

    // ВЫЗОВЫ
    case "calls":
  content.innerHTML = `
  <div class="calls-page">

    <header class="calls-header">
      <h2>Вызовы</h2>
    </header>

    <div class="calls-list">
      ${phoneData.calls.map(call => `
        <div class="call-row">

          <img
            class="call-avatar"
            src="${call.avatar || "assets/unknown.jpg"}"
            alt=""
          >

          <div class="call-info">
            <div class="call-name">${call.name}</div>
            <div class="call-type">${call.type}</div>
          </div>

          <div class="call-time">${call.time}</div>

          <img
            class="call-icon"
            src="assets/phonecall.png"
            alt="Вызов"
          >

        </div>
      `).join("")}
    </div>

    <nav class="calls-bottom-nav">
      <button aria-label="Контакты">
        <img src="assets/unknown.jpg" alt="">
      </button>

      <button aria-label="Клавиатура">
        <img src="assets/keypad.png" alt="">
      </button>
    </nav>

  </div>
`;
break;

// ГАЛЕРЕЯ
case "gallery":
  showGallery();
  break;

    // КАМЕРА
  case "camera":
  content.innerHTML = `
    <div class="camera-page">

      <video
        class="camera-video"
        src="assets/camera.mp4"
        autoplay
        loop
        muted
        playsinline
      ></video>

      <div class="camera-top-bar">
        <button class="camera-control" aria-label="Вспышка">⚡︎</button>
        <span class="camera-hdr">⌄</span>
        <span class="camera-hdr">HDR</span>
      </div>

      <div class="camera-bottom">

        <div class="camera-modes">
          <button class="camera-mode-option">МЕДЛЕННО</button>
          <button class="camera-mode-option">ВИДЕО</button>
          <button class="camera-mode-option active">ФОТО</button>
          <button class="camera-mode-option">ПОРТРЕТ</button>
          <button class="camera-mode-option">КВАДРАТ</button>
        </div>

        <div class="camera-controls">

          <button class="camera-gallery" aria-label="Последнее фото">
            <img src="assets/gallery/котенок-чонвон.jpg" alt="">
          </button>

          <button class="camera-shutter" aria-label="Сделать фото">
            <span></span>
          </button>

          <button class="camera-flip" aria-label="Обратная камера">
            <span>↺</span>
          </button>

        </div>

      </div>

    </div>
  `;
  break;

    // ЗАМЕТКИ
case "notes":
  showNotesList();
  break;

    // НАВИГАТОР
case "navigator":
  content.innerHTML = `
    <div class="navigator-page">

      <div class="navigator-map">
        <div class="navigator-top">
          <div class="navigator-search">
            <span>⌕</span>
            <span>Поиск мест и адресов</span>
          </div>
          <button class="navigator-arrow" type="button">➤</button>
        </div>

        <div class="navigator-categories">
          <div>🍽️ Рестораны</div>
          <div>☕ Кафе</div>
          <div>🛍️ Магазины</div>
          <div>⛽ Заправки</div>
        </div>
      </div>

      <div class="navigator-history">
        <h3>История маршрутов</h3>

        ${phoneData.addresses.slice(0, 3).map((address, index) => `
          <div class="navigator-route">
            <span class="route-icon">↗</span>
            <div>
              <p>${address}</p>
            </div>
          </div>
        `).join("")}

      </div>

    </div>
  `;
  break;
// МУЗЫКА
case "music":
  content.innerHTML = `
    <div class="music-page">

      <div class="music-album">
        <img src="assets/album-01.jpeg" alt="Обложка альбома">
      </div>

      <div class="music-info">
        <div class="music-track">
          <h2>Sleep Walk</h2>
          <p>Deftones</p>
        </div>

        <div class="music-more">•••</div>
      </div>

      <div class="music-progress">
        <div class="music-progress-line">
          <div class="music-progress-fill"></div>
        </div>
        <div class="music-time">
          <span>1:24</span>
          <span>3:45</span>
        </div>
      </div>

      <div class="music-controls">
        <span class="music-control">⏮</span>
        <span class="music-play">▶</span>
        <span class="music-control">⏭</span>
      </div>

    </div>
  `;
  break;

   // ПЕРЕВОДЧИК
case "translator":
  const currentTranslation = phoneData.translations[0];

  content.innerHTML = `
    <div class="translator-page">

      <div class="translator-header">
        <div class="translator-language">Английский</div>
        <div class="translator-switch">⇄</div>
        <div class="translator-language">Корейский</div>
      </div>

      <div class="translator-original">
        <p>${currentTranslation.english}</p>
        <span class="translator-clear">×</span>
      </div>

      <div class="translator-result">
        <p>${currentTranslation.korean}</p>
      </div>

      <div class="translator-history">
        <h3>История переводов</h3>

        ${phoneData.translations.slice(1, 4).map(item => `
          <div class="translator-history-item">
            <p class="translator-history-english">${item.english}</p>
            <p class="translator-history-korean">${item.korean}</p>
          </div>
        `).join("")}

      </div>

    </div>
  `;
  break;
// ИНСТА
case "instagram":
  content.innerHTML = `
    <div class="instagram-page">
      <img src="assets/insta-page.jpg" alt="Instagram">
    </div>
  `;
  break;
    // БАНК
case "bank":
  content.innerHTML = `
    <div class="bank-page">
      <h2 class="bank-title">Bank of America</h2>

      <div class="bank-balance-card">
        <p>Общий баланс</p>
        <h1>${phoneData.bank.balance}</h1>

        <div class="bank-actions">
          <button type="button">↗ Отправить</button>
          <button type="button">↙ Запросить</button>
        </div>
      </div>

      <div class="bank-statistics">
        <div class="bank-stat">
          <p>Потратили</p>
          <h3>${phoneData.bank.spent}</h3>
        </div>

        <div class="bank-stat">
          <p>Получили</p>
          <h3>${phoneData.bank.received}</h3>
        </div>
      </div>
    </div>
  `;
  break;

    // БРАУЗЕР
case "browser":
  showBrowser();
  break;

    default:
      content.innerHTML = `
        <h2>Приложение не найдено</h2>
      `;
  }
}
// СПИСОК ЗАМЕТОК
function showNotesList() {
  const content = document.getElementById("appContent");

  content.innerHTML = `
    <div class="notes-page">
      <h2 class="notes-main-title">Заметки</h2>

      <div class="notes-list">
        ${phoneData.notes.map((note, index) => `
          <div class="note-item" onclick="openNote(${index})">
            <h3>${note.title}</h3>
            <p>${note.preview}</p>
          </div>
        `).join("")}
      </div>
    </div>
  `;
}

// ОТКРЫТИЕ ЗАМЕТКИ
function openNote(index) {
  const note = phoneData.notes[index];
  const content = document.getElementById("appContent");

  content.innerHTML = `
    <div class="notes-page note-reading">
      <button class="note-back" onclick="showNotesList()">
        ‹ Все заметки
      </button>

      <h2>${note.title}</h2>

      <div class="note-full-content">
        ${note.content.replace(/\n/g, "<br>")}
      </div>
    </div>
  `;
}

// ОТКРЫТИЕ ОТДЕЛЬНОГО ЧАТА
function openChat(index) {
  const chat = phoneData.chats[index];
  const content = document.getElementById("appContent");

  // Отмечаем чат прочитанным
  chat.unread = false;

  // Запускаем сообщения, назначенные для открытия этого чата
  playOpeningMessages(chat);

  content.innerHTML = `
    <div class="chat-page" data-chat-name="${chat.name}">

      <header class="chat-header">
        <button class="chat-back" onclick="showApp('messages')">
          ‹
        </button>

        <div class="chat-header-info">
          <h2>${chat.name}</h2>
          ${chat.status ? `<span>${chat.status}</span>` : ""}
        </div>

        <button class="chat-header-search" aria-label="Поиск">
          ⌕
        </button>
      </header>

      <div class="chat-messages" id="chatMessages">
        ${renderChatMessages(chat)}
      </div>

      <div class="chat-input-bar">
        <button class="attach-button" aria-label="Прикрепить файл">
          +
        </button>

        <input
          type="text"
          id="messageInput"
          placeholder="Сообщение..."
          onkeydown="if(event.key === 'Enter') sendMessage(${index})"
        >

        <button
          class="send-button"
          onclick="sendMessage(${index})"
          aria-label="Отправить"
        >
          ➤
        </button>
      </div>

    </div>
  `;

  const messages = document.getElementById("chatMessages");
  messages.scrollTop = messages.scrollHeight;
}

function renderChatMessages(chat) {
  let previousSender = null;
  let previousDate = null;

  return chat.messages.map((item, index) => {
    // Поддерживаются старые сообщения-массивы
    // и новые сообщения-объекты.
    const message = Array.isArray(item)
      ? {
          sender: item[0],
          text: item[1],
          time: item[2] || "",
          date: item[3] || "",
          type: "text"
        }
      : item;

    const sender = message.sender;
    const isMe = sender === "me";
    const dateChanged = message.date && message.date !== previousDate;

    const firstInGroup =
      sender !== previousSender || dateChanged;

    const nextItem = chat.messages[index + 1];

    const nextMessage = nextItem
      ? Array.isArray(nextItem)
        ? {
            sender: nextItem[0],
            date: nextItem[3] || ""
          }
        : nextItem
      : null;

    const lastInGroup =
      !nextMessage ||
      nextMessage.sender !== sender ||
      (message.date && nextMessage.date !== message.date);

    let result = "";

    // Содержимое сообщения
    let messageContent = "";

    if (message.type === "image" || message.type === "video") {
      messageContent = `
        <div class="chat-media-card">
          ${
            message.type === "video"
              ? `<video src="${message.src}" controls playsinline></video>`
              : `<img src="${message.src}" alt="Фото">`
          }
          ${message.caption ? `<p>${message.caption}</p>` : ""}
        </div>
      `;
    } else if (message.type === "file") {
      messageContent = `
        <div class="chat-special-card">
          <span>📄</span>
          <div>
            <strong>${message.name || "Файл"}</strong>
            <small>${message.caption || ""}</small>
          </div>
        </div>
      `;
    } else if (message.type === "gift") {
      messageContent = `
        <div class="chat-special-card">
          <span>🎁</span>
          <div>
            <strong>${message.name || "Gifticon"}</strong>
            <small>${message.caption || ""}</small>
          </div>
        </div>
      `;
    } else if (message.type === "map") {
      messageContent = `
        <div class="chat-special-card">
          <span>📍</span>
          <div>
            <strong>${message.name || "Местоположение"}</strong>
            <small>${message.caption || message.text || ""}</small>
          </div>
        </div>
      `;
      
    } else if (message.type === "voice") {
      messageContent = `
        <div class="chat-special-card">
          <span>▶</span>
          <div>
            <strong>Голосовое сообщение</strong>
            <small>${message.duration || ""}</small>
          </div>
        </div>
      `;
    } else {
      messageContent = `<div class="message-text">${message.text || ""}</div>`;
    }

    result += `
      <div class="message-row ${isMe ? "outgoing-row" : "incoming-row"}
        ${firstInGroup ? "first-in-group" : ""}
        ${lastInGroup ? "last-in-group" : ""}">

        ${
          !isMe && firstInGroup
            ? `<img class="chat-message-avatar"
                src="${chat.avatar || "assets/unknown.jpg"}"
                alt="">`
            : !isMe
              ? `<div class="chat-avatar-placeholder"></div>`
              : ""
        }

        <div class="message-column">

          ${
            !isMe && firstInGroup
              ? `<div class="message-sender">${chat.name}</div>`
              : ""
          }

          <div class="message-line">

            ${
              isMe && message.time
                ? `<span class="message-meta">${message.time}</span>`
                : ""
            }

            <div class="message ${isMe ? "my-message" : "their-message"}">
              ${messageContent}
            </div>

            ${
              !isMe && message.time
                ? `<span class="message-meta">${message.time}</span>`
                : ""
            }

          </div>
        </div>

      </div>
    `;

    previousSender = sender;
    previousDate = message.date || previousDate;

    return result;
  }).join("");
}

function sendMessage(index) {
  const input = document.getElementById("messageInput");
  const text = input.value.trim();

  if (!text) return;

  phoneData.chats[index].messages.push(["me", text]);

  openChat(index);
}
function playOpeningMessages(chat) {
  if (!chat.openingMessages || chat.openingMessages.length === 0) {
    return;
  }

  if (chat.openingMessagesPlayed) {
    return;
  }

  chat.openingMessagesPlayed = true;

  chat.openingMessages.forEach(message => {
    setTimeout(() => {
  // Показываем «печатает...»
  const messagesContainer = document.getElementById("chatMessages");

  if (messagesContainer) {
    messagesContainer.insertAdjacentHTML("beforeend", `
      <div class="typing-indicator" id="typingIndicator">
        <span></span><span></span><span></span>
      </div>
    `);

    messagesContainer.scrollTop = messagesContainer.scrollHeight;
  }

  // Через 1,5 секунды убираем облачко и показываем сообщение
  setTimeout(() => {
    document.getElementById("typingIndicator")?.remove();

    chat.messages.push({
      sender: message.sender || "them",
      text: message.text,
      time: message.time || "",
      type: "text"
    });

    const currentChat = document.querySelector(".chat-page");

    if (currentChat && currentChat.dataset.chatName === chat.name) {
      const messagesContainer = document.getElementById("chatMessages");
      messagesContainer.innerHTML = renderChatMessages(chat);
      messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }
  }, 1500);

}, message.delay || 1500);
  });
}
// ===============================
// ГАЛЕРЕЯ
// ===============================

let galleryView = "library";
let galleryAlbum = "photos";
let galleryViewerIndex = 0;
let galleryViewerPhotos = [];
let gallerySelecting = false;
let gallerySelected = [];
let gallerySearchOpen = false;
let gallerySearchText = "";

function getGalleryPhotos(album = "photos") {
  const gallery = phoneData.gallery;

  if (album === "all") {
    return gallery.photos || [];
  }

  if (album === "kitten") {
    return gallery.kitten || [];
  }

  if (album === "deleted") {
    return gallery.deleted || [];
  }

  return gallery.photos || [];
}

// Определение видео по расширению файла
function isGalleryVideo(photo) {
  return /\.(mp4|mov|webm|m4v)$/i.test(photo.src);
}

// Главная медиатека
function showGallery() {
  galleryView = "library";
  galleryAlbum = "photos";
  gallerySelecting = false;
  gallerySelected = [];
  gallerySearchOpen = false;
  gallerySearchText = "";

  renderGallery();
}

function renderGallery() {
  const content = document.getElementById("appContent");

  let photos = getGalleryPhotos(
    galleryView === "album" ? galleryAlbum : "all"
  );

  if (gallerySearchText.trim()) {
    photos = photos.filter(photo =>
      photo.src.toLowerCase().includes(gallerySearchText.toLowerCase())
    );
  }

  const title =
    galleryView === "albums" ? "Альбомы" :
    galleryView === "album" && galleryAlbum === "kitten" ? "my j" :
    galleryView === "album" && galleryAlbum === "deleted" ? "Недавно удалённые" :
    "Фото";

  content.innerHTML = `
  <div class="gallery-page">

    <div class="gallery-content">

      <div class="gallery-header">
        <div>
          <h1>${title}</h1>
          ${
            galleryView !== "albums"
              ? `<p>${photos.length} объектов</p>`
              : ""
          }
        </div>

        <div class="gallery-header-actions">
          ${
            galleryView !== "albums"
              ? `<button class="gallery-search-button"
                  onclick="toggleGallerySearch()">⌕</button>`
              : ""
          }
        </div>
      </div>

      ${
        gallerySearchOpen
          ? `<input class="gallery-search-input"
              placeholder="Поиск по названию файла"
              value="${gallerySearchText}"
              oninput="updateGallerySearch(this.value)">`
          : ""
      }

      ${
        galleryView === "albums"
          ? renderGalleryAlbums()
          : renderGalleryGrid(photos)
      }

    </div>

    ${renderGalleryBottomNav()}

  </div>
`;
}

// Сетка фотографий
function renderGalleryGrid(photos) {
  if (!photos.length) {
    return `<div class="gallery-empty">Нет фотографий</div>`;
  }

  return `
    <div class="gallery-grid">
      ${photos.map((photo, index) => `
        <div class="gallery-thumbnail
          ${gallerySelected.includes(photo.src) ? "selected" : ""}"
          onclick="galleryThumbnailClick(${index})">

          ${
            isGalleryVideo(photo)
              ? `<video src="${photo.src}" muted playsinline></video>
                 <span class="gallery-video-mark">▶</span>`
              : `<img src="${photo.src}" alt="Фото" loading="lazy">`
          }

          ${
            gallerySelecting
              ? `<span class="gallery-check">
                  ${gallerySelected.includes(photo.src) ? "✓" : ""}
                </span>`
              : ""
          }

        </div>
      `).join("")}
    </div>
  `;
}

// Альбомы
function renderGalleryAlbums() {
  const kittenCount = getGalleryPhotos("kitten").length;
  const deletedCount = getGalleryPhotos("deleted").length;

  return `
    <div class="gallery-albums">

      <div class="gallery-album-card"
        onclick="openGalleryAlbum('kitten')">

        <div class="gallery-album-cover">
          ${
            getGalleryPhotos("kitten")[0]
              ? `<img src="${getGalleryPhotos("kitten")[0].src}" alt="">`
              : ""
          }
        </div>

        <h3>my j</h3>
        <p>${kittenCount} фото</p>
      </div>

      <div class="gallery-album-card"
        onclick="openGalleryAlbum('deleted')">

        <div class="gallery-album-cover">
          <img src="assets/lock.jpg" alt="">
        </div>

        <h3>Недавно удалённые</h3>
        <p>${deletedCount} фото</p>
      </div>

    </div>
  `;
}

// Нижние вкладки
function renderGalleryBottomNav() {
  return `
    <nav class="gallery-bottom-nav">

      <button onclick="galleryOpenLibrary()"
        class="${galleryView === "library" ? "active" : ""}">
        <img src="assets/media.png" alt="">
        <span>Медиатека</span>
      </button>

      <button onclick="galleryOpenAlbums()"
        class="${galleryView === "albums" ? "active" : ""}">
        <img src="assets/album.png" alt="">
        <span>Альбомы</span>
      </button>

    </nav>
  `;
}

// Переключение вкладок
function galleryOpenLibrary() {
  galleryView = "library";
  galleryAlbum = "photos";
  gallerySelecting = false;
  gallerySelected = [];
  renderGallery();
}

function galleryOpenAlbums() {
  galleryView = "albums";
  gallerySelecting = false;
  gallerySelected = [];
  renderGallery();
}

// Открытие альбома
function openGalleryAlbum(album) {
  galleryView = "album";
  galleryAlbum = album;
  gallerySelecting = false;
  gallerySelected = [];
  renderGallery();
}

// Поиск
function toggleGallerySearch() {
  gallerySearchOpen = !gallerySearchOpen;
  gallerySearchText = "";
  renderGallery();
}

function updateGallerySearch(value) {
  gallerySearchText = value;

  const input = document.querySelector(".gallery-search-input");
  const cursorPosition = input ? input.selectionStart : value.length;

  renderGallery();

  const newInput = document.querySelector(".gallery-search-input");
  if (newInput) {
    newInput.focus();
    newInput.setSelectionRange(cursorPosition, cursorPosition);
  }
}

// Выбор фотографий
function toggleGallerySelection() {
  gallerySelecting = !gallerySelecting;
  gallerySelected = [];
  renderGallery();
}

function galleryThumbnailClick(index) {
  const photos = getGalleryPhotos(
    galleryView === "album" ? galleryAlbum : "all"
  ).filter(photo =>
    !gallerySearchText.trim() ||
    photo.src.toLowerCase().includes(gallerySearchText.toLowerCase())
  );

  const photo = photos[index];
  if (!photo) return;

  if (gallerySelecting) {
    if (gallerySelected.includes(photo.src)) {
      gallerySelected = gallerySelected.filter(src => src !== photo.src);
    } else {
      gallerySelected.push(photo.src);
    }

    renderGallery();
    return;
  }

  openGalleryViewer(photos, index);
}

// Полноэкранный просмотр
function openGalleryViewer(photos, index) {
  galleryViewerPhotos = photos;
  galleryViewerIndex = index;

  renderGalleryViewer();
}

function renderGalleryViewer() {
  const content = document.getElementById("appContent");
  const photo = galleryViewerPhotos[galleryViewerIndex];

  if (!photo) return;

  content.innerHTML = `
    <div class="gallery-viewer"
      ontouchstart="galleryTouchStart(event)"
      ontouchend="galleryTouchEnd(event)">

      <button class="gallery-viewer-close"
        onclick="closeGalleryViewer()">
        ‹
      </button>

      <div class="gallery-viewer-counter">
        ${galleryViewerIndex + 1} из ${galleryViewerPhotos.length}
      </div>

      <button class="gallery-viewer-arrow gallery-viewer-prev"
        onclick="galleryPreviousPhoto()"
        ${galleryViewerIndex === 0 ? "disabled" : ""}>
        ‹
      </button>

      <div class="gallery-viewer-media">
        ${
          isGalleryVideo(photo)
            ? `<video src="${photo.src}" controls autoplay playsinline></video>`
            : `<img src="${photo.src}" alt="Фото">`
        }
      </div>

      <button class="gallery-viewer-arrow gallery-viewer-next"
        onclick="galleryNextPhoto()"
        ${galleryViewerIndex === galleryViewerPhotos.length - 1 ? "disabled" : ""}>
        ›
      </button>

      <div class="gallery-viewer-bottom">
        ${photo.favorite ? "♥" : ""}
      </div>

      <button class="gallery-viewer-home"
        onclick="goHome()"
        aria-label="На главный экран">
        <span></span>
      </button>

    </div>
  `;
}
// Свайпы
let galleryTouchX = 0;
let galleryTouchY = 0;

function galleryTouchStart(event) {
  galleryTouchX = event.changedTouches[0].screenX;
  galleryTouchY = event.changedTouches[0].screenY;
}

function galleryTouchEnd(event) {
  const endX = event.changedTouches[0].screenX;
  const endY = event.changedTouches[0].screenY;

  const differenceX = endX - galleryTouchX;
  const differenceY = endY - galleryTouchY;

  if (Math.abs(differenceX) < 50 ||
      Math.abs(differenceX) < Math.abs(differenceY)) {
    return;
  }

  if (differenceX < 0) {
    galleryNextPhoto();
  } else {
    galleryPreviousPhoto();
  }
}

function galleryNextPhoto() {
  if (galleryViewerIndex < galleryViewerPhotos.length - 1) {
    galleryViewerIndex++;
    renderGalleryViewer();
  }
}

function galleryPreviousPhoto() {
  if (galleryViewerIndex > 0) {
    galleryViewerIndex--;
    renderGalleryViewer();
  }
}

// Возврат к сетке
function closeGalleryViewer() {
  renderGallery();
}
// ===============================
// БРАУЗЕР
// ===============================

function showBrowser() {
  const content = document.getElementById("appContent");

  content.innerHTML = `
    <div class="browser-page">

      <div class="browser-header">
        <h2>История поиска</h2>

        <div class="browser-header-actions">
          <button type="button" class="browser-close">х</button>
        </div>
      </div>

      <div class="browser-history">
        ${phoneData.browser.map(query => `
          <div class="browser-history-item">
            <span class="browser-search-icon">⌕</span>
            <p>${query}</p>
          </div>
        `).join("")}
      </div>

      <div class="browser-bottom">

        <div class="browser-search-bar">
          <span>⌕</span>
          <p>Поиск или ввод названия сайта</p>
        </div>

        <div class="browser-keyboard">

          <div class="browser-keyboard-row">
            ${"qwertyuiop".split("").map(key =>
              `<span>${key}</span>`
            ).join("")}
          </div>

          <div class="browser-keyboard-row keyboard-middle">
            ${"asdfghjkl".split("").map(key =>
              `<span>${key}</span>`
            ).join("")}
          </div>

          <div class="browser-keyboard-row">
            <span class="keyboard-special">⇧</span>
            ${"zxcvbnm".split("").map(key =>
              `<span>${key}</span>`
            ).join("")}
            <span class="keyboard-special">⌫</span>
          </div>

          <div class="browser-keyboard-row keyboard-bottom-row">
            <span class="keyboard-special">123</span>
            <span class="keyboard-special">KR</span>
            <span class="keyboard-space">English (US)</span>
            <span class="keyboard-special">↵</span>
          </div>

        </div>

      </div>

    </div>
  `;
}