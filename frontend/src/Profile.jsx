import React, { useEffect, useMemo, useState } from "react";
import { initialProducts } from "./data.js";
import { Icon } from "./components.jsx";
import { GlassSelect } from "./components/ui/GlassSelect.jsx";
import { api } from "./api.js";

const copy = {
  ru: {title:"Личный кабинет",hello:"Добро пожаловать",account:"Управление аккаунтом",back:"Вернуться в магазин",sections:["Обзор","Мои заказы","Мои бронирования","Избранное","Корзина","Мои отзывы","Личные данные","Адреса доставки","Уведомления","Настройки","Выход из аккаунта"],welcome:"Здравствуйте",overview:"Обзор аккаунта",orders:"Заказы",bookings:"Бронирования",favorites:"Избранное",cart:"Корзина",reviews:"Отзывы",personal:"Личные данные",addresses:"Адреса доставки",notifications:"Уведомления",settings:"Настройки",name:"Имя",email:"Email",phone:"Телефон",save:"Сохранить",currentPassword:"Текущий пароль",newEmail:"Новый email",newPassword:"Новый пароль",confirmPassword:"Повторите пароль",changeEmail:"Изменить email",changePassword:"Изменить пароль",profileSaved:"Данные сохранены",saved:"Изменения сохранены",passwordMismatch:"Пароли не совпадают",requiredPassword:"Введите текущий пароль для подтверждения",emptyOrders:"Заказов пока нет",emptyBookings:"Активных бронирований нет",emptyFavorites:"В избранном пока пусто",emptyCart:"Корзина пока пуста",emptyReviews:"Вы пока не оставляли отзывы",emptyAddresses:"Сохранённых адресов пока нет",addressPlaceholder:"Например, Бишкек, ул. ...",addAddress:"Добавить адрес",remove:"Удалить",items:"товаров",total:"Сумма",until:"Действует до",status:"Статус",active:"Активен",ordered:"Заказ принят",created:"Создан",locale:"Язык интерфейса",theme:"Тема оформления",light:"Светлая",dark:"Тёмная",notificationsEmail:"Получать новости и предложения по email",notificationsOrders:"Уведомления о заказах и бронированиях",privacy:"Настройки хранятся в этом браузере для вашего аккаунта.",chooseSection:"Выберите раздел в меню справа.",signOutAsk:"Выйти из аккаунта?",yes:"Выйти",no:"Отмена",error:"Не удалось выполнить запрос. Попробуйте ещё раз.",emailChanged:"Email обновлён",passwordChanged:"Пароль обновлён",namePhone:"Изменение контактных данных",secureEmail:"Подтвердите изменение паролем аккаунта",securePassword:"Подтвердите текущий пароль",noImage:"Изображение товара",empty:"Здесь пока ничего нет",overviewText:"Здесь собраны ваши заказы, бронирования и быстрые ссылки.",perItem:" шт.",buy:"Продолжить покупки"},
  ky: {title:"Жеке кабинет",hello:"Кош келиңиз",account:"Аккаунтту башкаруу",back:"Дүкөнгө кайтуу",sections:["Обзор","Буйрутмаларым","Брондорум","Тандалгандар","Себет","Пикирлерим","Жеке маалыматтар","Жеткирүү даректери","Билдирмелер","Жөндөөлөр","Аккаунттан чыгуу"],welcome:"Саламатсызбы",overview:"Аккаунт жөнүндө",orders:"Буйрутмалар",bookings:"Брондор",favorites:"Тандалгандар",cart:"Себет",reviews:"Пикирлер",personal:"Жеке маалыматтар",addresses:"Жеткирүү даректери",notifications:"Билдирмелер",settings:"Жөндөөлөр",name:"Аты-жөнү",email:"Email",phone:"Телефон",save:"Сактоо",currentPassword:"Учурдагы сырсөз",newEmail:"Жаңы email",newPassword:"Жаңы сырсөз",confirmPassword:"Сырсөздү кайталаңыз",changeEmail:"Email өзгөртүү",changePassword:"Сырсөздү өзгөртүү",profileSaved:"Маалымат сакталды",saved:"Өзгөртүүлөр сакталды",passwordMismatch:"Сырсөздөр дал келбейт",requiredPassword:"Ырастоо үчүн учурдагы сырсөздү киргизиңиз",emptyOrders:"Азырынча буйрутма жок",emptyBookings:"Активдүү брондор жок",emptyFavorites:"Тандалгандар азырынча бош",emptyCart:"Себет азырынча бош",emptyReviews:"Азырынча пикир калтырган жоксуз",emptyAddresses:"Сакталган даректер жок",addressPlaceholder:"Мисалы, Бишкек ш., ... көч.",addAddress:"Дарек кошуу",remove:"Өчүрүү",items:"товар",total:"Сумма",until:"Бүткөн убактысы",status:"Статус",active:"Активдүү",ordered:"Буйрутма кабыл алынды",created:"Түзүлгөн",locale:"Интерфейс тили",theme:"Көрүнүш темасы",light:"Күндүзгү",dark:"Түнкү",notificationsEmail:"Email аркылуу жаңылыктарды алуу",notificationsOrders:"Буйрутма жана брон тууралуу билдирмелер",privacy:"Жөндөөлөр аккаунтуңуз үчүн ушул браузерде сакталат.",chooseSection:"Оң жактагы менюдан бөлүм тандаңыз.",signOutAsk:"Аккаунттан чыгасызбы?",yes:"Чыгуу",no:"Жокко чыгаруу",error:"Сурам аткарылган жок. Кайра аракет кылыңыз.",emailChanged:"Email жаңыртылды",passwordChanged:"Сырсөз жаңыртылды",namePhone:"Байланыш маалыматтарын өзгөртүү",secureEmail:"Email өзгөртүү үчүн сырсөз менен ырастаңыз",securePassword:"Учурдагы сырсөз менен ырастаңыз",noImage:"Товардын сүрөтү",empty:"Азырынча маалымат жок",overviewText:"Бул жерде буйрутмаларыңыз, брондоруңуз жана бөлүмдөргө шилтемелер бар.",perItem:" даана",buy:"Сатып алууну улантуу"},
  en: {title:"My account",hello:"Welcome back",account:"Account management",back:"Back to shop",sections:["Overview","My orders","My reservations","Wishlist","Cart","My reviews","Personal details","Delivery addresses","Notifications","Settings","Sign out"],welcome:"Hello",overview:"Account overview",orders:"Orders",bookings:"Reservations",favorites:"Wishlist",cart:"Cart",reviews:"Reviews",personal:"Personal details",addresses:"Delivery addresses",notifications:"Notifications",settings:"Settings",name:"Name",email:"Email",phone:"Phone",save:"Save changes",currentPassword:"Current password",newEmail:"New email",newPassword:"New password",confirmPassword:"Confirm password",changeEmail:"Change email",changePassword:"Change password",profileSaved:"Details saved",saved:"Changes saved",passwordMismatch:"Passwords do not match",requiredPassword:"Enter your current password to confirm",emptyOrders:"No orders yet",emptyBookings:"No active reservations",emptyFavorites:"Your wishlist is empty",emptyCart:"Your cart is empty",emptyReviews:"You have not left any reviews",emptyAddresses:"No saved addresses",addressPlaceholder:"For example, 12 Main Street",addAddress:"Add address",remove:"Remove",items:"items",total:"Total",until:"Expires",status:"Status",active:"Active",ordered:"Order received",created:"Created",locale:"Interface language",theme:"Appearance",light:"Light",dark:"Dark",notificationsEmail:"Receive news and offers by email",notificationsOrders:"Order and reservation updates",privacy:"Settings are saved in this browser for your account.",chooseSection:"Choose a section from the menu on the right.",signOutAsk:"Sign out of your account?",yes:"Sign out",no:"Cancel",error:"Could not complete the request. Try again.",emailChanged:"Email updated",passwordChanged:"Password updated",namePhone:"Update contact details",secureEmail:"Confirm with your account password",securePassword:"Confirm your current password",noImage:"Product image",empty:"Nothing here yet",overviewText:"Your orders, reservations and quick links at a glance.",perItem:" pcs.",buy:"Continue shopping"}
};

const telegramCopy = {
  ru: {title:"Восстановление через Telegram",description:"Привяжите личный Telegram к аккаунту, чтобы получать коды восстановления в чате с ботом.",linked:"Telegram привязан",notLinked:"Telegram не привязан",password:"Текущий пароль",link:"Привязать Telegram",replace:"Привязать другой Telegram",openBot:"Открыть бота",check:"Проверить привязку",waiting:"Откройте бота и нажмите Start, затем проверьте привязку.",linkedNotice:"Telegram успешно привязан",unlink:"Отвязать Telegram",unlinked:"Telegram отвязан",unavailable:"Telegram пока не настроен на сервере. Обратитесь к администратору.",expired:"Ссылка истекла. Запросите новую.",invalidPassword:"Неверный пароль аккаунта.",deliveryFailed:"Не удалось отправить код в Telegram. Попробуйте позже."},
  ky: {title:"Telegram аркылуу калыбына келтирүү",description:"Сырсөздү калыбына келтирүү коддорун боттон алуу үчүн жеке Telegram аккаунтуңузду байланыштырыңыз.",linked:"Telegram байланыштырылды",notLinked:"Telegram байланышкан эмес",password:"Учурдагы сырсөз",link:"Telegram байланыштыруу",replace:"Башка Telegram байланыштыруу",openBot:"Ботту ачуу",check:"Байланышты текшерүү",waiting:"Ботту ачып Start баскычын басыңыз, андан кийин байланышты текшериңиз.",linkedNotice:"Telegram ийгиликтүү байланыштырылды",unlink:"Telegram байланышын үзүү",unlinked:"Telegram байланышы үзүлдү",unavailable:"Серверде Telegram азырынча туураланган эмес. Администраторго кайрылыңыз.",expired:"Шилтеменин мөөнөтү бүттү. Жаңысын сураңыз.",invalidPassword:"Аккаунттун сырсөзү туура эмес.",deliveryFailed:"Telegram'га код жөнөтүлгөн жок. Кийин кайра аракет кылыңыз."},
  en: {title:"Telegram recovery",description:"Link your personal Telegram account to receive password recovery codes in a private bot chat.",linked:"Telegram linked",notLinked:"Telegram not linked",password:"Current password",link:"Link Telegram",replace:"Link another Telegram",openBot:"Open bot",check:"Check link",waiting:"Open the bot and press Start, then check the link.",linkedNotice:"Telegram linked successfully",unlink:"Unlink Telegram",unlinked:"Telegram unlinked",unavailable:"Telegram is not configured on the server yet. Contact the administrator.",expired:"The link expired. Request a new one.",invalidPassword:"Incorrect account password.",deliveryFailed:"Could not send the code to Telegram. Try again later."}
};

const sectionKeys = ["overview","orders","bookings","favorites","cart","reviews","personal","addresses","notifications","settings","logout"];
const icons = ["gem","orders","bookings","heart","cart","reviews","person","address","bell","settings","logout"];
const safeRead = (key, fallback) => { try { const value = JSON.parse(localStorage.getItem(`autoneed-${key}`)); return value ?? fallback; } catch { return fallback; } };
const safeWrite = (key, value) => localStorage.setItem(`autoneed-${key}`, JSON.stringify(value));
const accountStoreKey = (user, key) => `autoneed-account:${encodeURIComponent(String(user.email || user.phone || "guest").toLowerCase())}:${key}`;
const readAccount = (user, key, fallback) => { try { return JSON.parse(localStorage.getItem(accountStoreKey(user,key))) ?? fallback; } catch { return fallback; } };
const writeAccount = (user, key, value) => localStorage.setItem(accountStoreKey(user,key), JSON.stringify(value));
const prettyDate = (value, lang) => { const date = new Date(value); return Number.isNaN(date.getTime()) ? "—" : new Intl.DateTimeFormat(lang === "en" ? "en-US" : lang === "ky" ? "ky-KG" : "ru-RU", { dateStyle:"medium" }).format(date); };
const getUser = () => safeRead("user", null) || (() => { try { return JSON.parse(localStorage.getItem("autoneed-user")); } catch { return null; } })();

function Profile(){
  const [user,setUser] = useState(getUser);
  const [lang,setLang] = useState(() => { const current = localStorage.getItem("autoneed-language") || "ru"; return current === "ky" ? "ky" : current === "kg" ? "ky" : current; });
  const [theme,setTheme] = useState(() => localStorage.getItem("autoneed-theme") === "dark" ? "dark" : "light");
  const [section,setSection] = useState(() => { const key = new URLSearchParams(location.search).get("section"); return sectionKeys.includes(key) ? key : "overview"; });
  const [notice,setNotice] = useState("");
  const [dataVersion,setDataVersion] = useState(0);
  const [saving,setSaving] = useState(false);
  const [telegramLinked,setTelegramLinked] = useState(() => Boolean(user?.telegramLinked));
  const [telegramLink,setTelegramLink] = useState(null);
  const [addresses,setAddresses] = useState(() => user ? readAccount(user,"addresses",[]) : []);
  const [prefs,setPrefs] = useState(() => user ? readAccount(user,"notifications",{email:true,orders:true}) : {email:true,orders:true});
  const [addressInput,setAddressInput] = useState("");
  const t = copy[lang] || copy.ru;
  const tg = telegramCopy[lang] || telegramCopy.ru;

  useEffect(() => {
    document.documentElement.lang = lang === "ky" ? "ky" : lang;
    document.body.classList.toggle("dark",theme === "dark");
    document.documentElement.classList.toggle("dark-preload",theme === "dark");
    localStorage.setItem("autoneed-language",lang === "ky" ? "ky" : lang);
    localStorage.setItem("autoneed-theme",theme);
  },[lang,theme]);
  useEffect(() => {
    const onPop = () => { const key = new URLSearchParams(location.search).get("section"); setSection(sectionKeys.includes(key) ? key : "overview"); };
    addEventListener("popstate",onPop); return () => removeEventListener("popstate",onPop);
  },[]);
  useEffect(() => { if(!notice)return; const id=setTimeout(()=>setNotice(""),3500); return()=>clearTimeout(id); },[notice]);
  useEffect(() => {
    if(!user){location.replace("index.html");return;}
    const name = document.querySelector("[data-auth]");
    if(name) name.href="profile.html";
  },[user]);

  const changeSection = key => {
    if(key === "logout"){ setSection("logout"); history.pushState({},"",`profile.html?section=logout`); return; }
    setSection(key); history.pushState({},"",`profile.html?section=${key}`); setNotice("");
    if(innerWidth < 740) document.querySelector(".account-content")?.scrollIntoView({behavior:"smooth",block:"start"});
  };
  const updateUser = next => { setUser(next); safeWrite("user",next); try { localStorage.setItem("autoneed-user",JSON.stringify(next)); } catch {} };

  const allOrders = safeRead("orders",[]);
  const orders = useMemo(() => (Array.isArray(allOrders)?allOrders:[]).filter(order => {
    const email = String(order.email || "").toLowerCase();
    return (email && email === String(user?.email || "").toLowerCase()) || (order.phone && user?.phone && String(order.phone).replace(/\D/g,"") === String(user.phone).replace(/\D/g,""));
  }).sort((a,b)=>Number(b.created||b.createdAt||0)-Number(a.created||a.createdAt||0)),[allOrders,user,dataVersion]);
  const bookings = useMemo(() => (Array.isArray(safeRead("bookings",[]))?safeRead("bookings",[]):[]).filter(item => Number(item.until)>Date.now() && ((item.email && item.email.toLowerCase() === String(user?.email||"").toLowerCase()) || (!item.email && item.phone && user?.phone && String(item.phone).replace(/\D/g,"") === String(user.phone).replace(/\D/g,"")))),[user,dataVersion]);
  const cart = safeRead("cart",[]);
  const wishlist = safeRead("wishlist",[]);
  const products = [...safeRead("admin-products",[]),...safeRead("products",[]),...initialProducts];
  const reviews = useMemo(() => Object.keys(localStorage).filter(key => key.startsWith("autoneed-reviews-")).flatMap(key => { try { return JSON.parse(localStorage.getItem(key)||"[]").filter(review => review.email && review.email === user?.email).map(review=>({...review,productId:key.replace("autoneed-reviews-","")})); } catch { return []; } }),[user,dataVersion]);
  const findProduct = id => products.find(product => String(product.id) === String(id));
  const itemName = item => { const value=item.name || findProduct(item.id)?.name; return value && typeof value === "object" ? value[lang] || value.ru || value.en || `ID ${item.id}` : value || (lang === "en" ? `Part ${item.id}` : `Товар ${item.id}`); };

  async function submitProfile(event){
    event.preventDefault(); const form=event.currentTarget; setSaving(true); setNotice("");
    const values=Object.fromEntries(new FormData(form));
    try{
      const result=await api.updateDetails({email:user.email,name:values.name.trim(),phone:values.phone.trim(),password:values.password});
      if(!result.ok)throw new Error(result.error||t.error);
      updateUser({...user,...result.data.user}); form.reset(); setNotice(t.profileSaved);
    }catch(error){setNotice(error.message||t.error);}finally{setSaving(false);}
  }
  async function submitEmail(event){
    event.preventDefault();const form=event.currentTarget;setSaving(true);setNotice("");const values=Object.fromEntries(new FormData(form));
    try{
      const result=await api.updateEmail({currentEmail:user.email,newEmail:values.newEmail,password:values.password});
      if(!result.ok)throw new Error(result.error||t.error);
      const nextUser={...user,email:result.data.user.email};
      if(addresses.length)writeAccount(nextUser,"addresses",addresses);
      updateUser(nextUser);form.reset();setAddresses(readAccount(nextUser,"addresses",addresses));setNotice(t.emailChanged);
    }catch(error){setNotice(error.message||t.error);}finally{setSaving(false);}
  }
  async function submitPassword(event){
    event.preventDefault();const form=event.currentTarget;setNotice("");const values=Object.fromEntries(new FormData(form));if(values.newPassword!==values.confirmPassword){setNotice(t.passwordMismatch);return;}setSaving(true);
    try{
      const result=await api.updatePassword({email:user.email,currentPassword:values.currentPassword,newPassword:values.newPassword});
      if(!result.ok)throw new Error(result.error||t.error);
      form.reset();setNotice(t.passwordChanged);
    }catch(error){setNotice(error.message||t.error);}finally{setSaving(false);}
  }
  async function submitTelegramLink(event){
    event.preventDefault();const form=event.currentTarget;setSaving(true);setNotice("");
    const values=Object.fromEntries(new FormData(form));
    try{
      const result=await api.startTelegramLink(user.email,values.password);
      if(!result.ok)throw new Error(result.error||t.error);
      setTelegramLink({token:result.data.linkToken,url:result.data.telegramUrl});
      form.reset();setNotice(tg.waiting);
    }catch(error){
      setNotice(error.message==="INVALID_CREDENTIALS"?tg.invalidPassword:error.message==="TELEGRAM_NOT_CONFIGURED"?tg.unavailable:t.error);
    }finally{setSaving(false);}
  }
  async function checkTelegramLink(){
    if(!telegramLink)return;
    setSaving(true);setNotice("");
    try{
      const result=await api.telegramLinkStatus(telegramLink.token);
      if(!result.ok)throw new Error(result.error||t.error);
      if(!result.data.linked){setNotice(tg.waiting);return;}
      setTelegramLinked(true);updateUser({...user,telegramLinked:true});setTelegramLink(null);setNotice(tg.linkedNotice);
    }catch(error){setNotice(error.message==="TELEGRAM_LINK_EXPIRED"?tg.expired:t.error);}finally{setSaving(false);}
  }
  async function submitTelegramUnlink(event){
    event.preventDefault();const form=event.currentTarget;setSaving(true);setNotice("");
    const values=Object.fromEntries(new FormData(form));
    try{
      const result=await api.unlinkTelegram(user.email,values.password);
      if(!result.ok)throw new Error(result.error||t.error);
      setTelegramLinked(false);updateUser({...user,telegramLinked:false});form.reset();setNotice(tg.unlinked);
    }catch(error){
      setNotice(error.message==="INVALID_CREDENTIALS"?tg.invalidPassword:t.error);
    }finally{setSaving(false);}
  }
  function addAddress(event){event.preventDefault();const value=addressInput.trim();if(!value)return;const next=[...addresses,{id:crypto.randomUUID?.()||String(Date.now()),value}];setAddresses(next);writeAccount(user,"addresses",next);setAddressInput("");setNotice(t.saved);}
  function removeAddress(id){const next=addresses.filter(address=>address.id!==id);setAddresses(next);writeAccount(user,"addresses",next);}
  function updatePrefs(key,value){const next={...prefs,[key]:value};setPrefs(next);writeAccount(user,"notifications",next);setNotice(t.saved);}
  function changeCart(id,delta){const next=cart.map(item=>item.id===id?{...item,qty:(Number(item.qty)||1)+delta}:item).filter(item=>item.qty>0);safeWrite("cart",next);setDataVersion(version=>version+1);setNotice("");}
  function removeFavorite(id){safeWrite("wishlist",wishlist.filter(item=>item!==id));setDataVersion(version=>version+1);setNotice("");}
  function cancelBooking(item){const all=safeRead("bookings",[]);safeWrite("bookings",all.filter(entry=>!(String(entry.id)===String(item.id)&&Number(entry.until)===Number(item.until)&&entry.phone===item.phone)));setDataVersion(version=>version+1);setNotice(t.saved);}

  if(!user)return null;
  const currentTitle = ({overview:t.overview,orders:t.orders,bookings:t.bookings,favorites:t.favorites,cart:t.cart,reviews:t.reviews,personal:t.personal,addresses:t.addresses,notifications:t.notifications,settings:t.settings,logout:t.sections[10]})[section];
  const empty = text => <div className="account-empty"><span><Icon name="gem" size={20}/></span><p>{text}</p></div>;
  const productRows = (items,kind) => items.length ? <div className="account-product-list">{items.map((item,index)=>{const product=findProduct(item.id);return <article className="account-product" key={`${item.id}-${index}`}><div className="account-product-image">{product?.image?<img src={product.image} alt={itemName(item)}/>:<span>AN</span>}</div><div className="account-product-info"><strong>{itemName(item)}</strong><small>{item.sku||product?.sku||`ID ${item.id}`}</small></div>{kind==="cart"&&<div className="account-quantity"><button onClick={()=>changeCart(item.id,-1)} aria-label="−">−</button><span>{item.qty||1}</span><button onClick={()=>changeCart(item.id,1)} aria-label="+">+</button></div>}<span className="account-product-count">{kind==="booking"?t.active:""}</span><b>{(item.price||product?.price)?`${new Intl.NumberFormat(lang==="en"?"en-US":"ru-RU").format(item.price||product.price)} сом`:""}</b>{kind==="favorites"&&<button className="account-row-action" onClick={()=>removeFavorite(item.id)}>{t.remove}</button>}{kind==="booking"&&<button className="account-row-action" onClick={()=>cancelBooking(item)}>{t.remove}</button>}</article>})}</div> : empty(kind==="favorites"?t.emptyFavorites:kind==="cart"?t.emptyCart:kind==="booking"?t.emptyBookings:t.emptyOrders);

  return <div className="account-shell">
    <header className="account-header"><a href="index.html" className="account-brand"><span className="account-brand-mark">A<span>N</span></span><span>Auto<span>Need</span><small>PARTS THAT MOVE YOU</small></span></a><div className="account-header-right"><a className="account-shop-link" href="index.html">{t.back}<span>↗</span></a><span className="account-header-user">{user.name||user.email}</span></div></header>
    <main className="account-layout">
      <section className="account-content" key={section}>
        <div className="account-page-heading"><div><span className="account-kicker">AUTO NEED / {t.account}</span><h1>{currentTitle}</h1><p>{section==="overview"?`${t.welcome}, ${user.name||user.email}. ${t.overviewText}`:t.chooseSection}</p></div><div className="account-user-chip"><span>{(user.name||user.email||"A").trim().charAt(0).toUpperCase()}</span><div><strong>{user.name||user.email}</strong><small>{user.email}</small></div></div></div>
        {notice&&<div className="account-notice" role="status">{notice}</div>}
        {section==="overview"&&<div className="account-section-body"><div className="account-stat-grid">{[["orders",orders.length,"orders"],["bookings",bookings.length,"bookings"],["favorites",wishlist.length,"heart"],["cart",cart.reduce((sum,item)=>sum+(Number(item.qty)||1),0),"cart"]].map(([key,value,icon])=><button className="account-stat" key={key} onClick={()=>changeSection(key)}><span><Icon name={icon} size={18}/></span><small>{t[key]}</small><strong>{value}</strong><i>→</i></button>)}</div><div className="account-overview-grid"><article className="account-panel"><div className="account-panel-heading"><div><span className="account-kicker">AUTO NEED</span><h2>{t.orders}</h2></div><button className="account-text-link" onClick={()=>changeSection("orders")}>→</button></div>{orders.length?<OrderList orders={orders.slice(0,3)} t={t} lang={lang}/>:empty(t.emptyOrders)}</article><article className="account-panel"><div className="account-panel-heading"><div><span className="account-kicker">AUTO NEED</span><h2>{t.bookings}</h2></div><button className="account-text-link" onClick={()=>changeSection("bookings")}>→</button></div>{bookings.length?productRows(bookings.slice(0,3),"booking"):empty(t.emptyBookings)}</article></div><p className="account-footnote">{t.privacy}</p></div>}
        {section==="orders"&&<div className="account-section-body">{orders.length?<OrderList orders={orders} t={t} lang={lang}/>:empty(t.emptyOrders)}</div>}
        {section==="bookings"&&<div className="account-section-body">{bookings.length?productRows(bookings,"booking"):empty(t.emptyBookings)}</div>}
        {section==="favorites"&&<div className="account-section-body">{productRows(wishlist.map(id=>({id})),"favorites")}</div>}
        {section==="cart"&&<div className="account-section-body">{productRows(cart,"cart")}<a className="account-primary-link" href="index.html">{t.buy} <span>↗</span></a></div>}
        {section==="reviews"&&<div className="account-section-body">{reviews.length?<div className="account-review-list">{reviews.map((review,index)=><article className="account-panel account-review" key={`${review.productId}-${index}`}><span className="account-stars">{Array.from({length:Math.max(1,Math.min(5,Number(review.rating)||5))},(_,i)=><Icon key={i} name="star" size={13}/>)}</span><small>{itemName({id:review.productId})} · {prettyDate(review.createdAt||review.date,lang)}</small><p>{review.text}</p></article>)}</div>:empty(t.emptyReviews)}</div>}
        {section==="personal"&&<div className="account-section-body"><div className="account-form-grid"><form className="account-panel account-form" onSubmit={submitProfile}><div className="account-panel-heading"><div><span className="account-kicker">01 / AUTO NEED</span><h2>{t.namePhone}</h2></div></div><label>{t.name}<input name="name" defaultValue={user.name||""} maxLength="80" required autoComplete="name"/></label><label>{t.phone}<input name="phone" type="tel" defaultValue={user.phone||""} maxLength="32" autoComplete="tel"/></label><label>{t.currentPassword}<input name="password" type="password" autoComplete="current-password" required/></label><button className="account-primary-button" disabled={saving}>{saving?"…":t.save}</button></form><form className="account-panel account-form" onSubmit={submitEmail}><div className="account-panel-heading"><div><span className="account-kicker">02 / AUTO NEED</span><h2>{t.changeEmail}</h2></div></div><p className="account-form-note">{t.secureEmail}</p><label>{t.email}<input value={user.email||""} readOnly/></label><label>{t.newEmail}<input name="newEmail" type="email" required autoComplete="email"/></label><label>{t.currentPassword}<input name="password" type="password" required autoComplete="current-password"/></label><button className="account-secondary-button" disabled={saving}>{t.changeEmail}</button></form><form className="account-panel account-form" onSubmit={submitPassword}><div className="account-panel-heading"><div><span className="account-kicker">03 / AUTO NEED</span><h2>{t.changePassword}</h2></div></div><p className="account-form-note">{t.securePassword}</p><label>{t.currentPassword}<input name="currentPassword" type="password" required autoComplete="current-password"/></label><label>{t.newPassword}<input name="newPassword" type="password" minLength="8" maxLength="128" required autoComplete="new-password"/></label><label>{t.confirmPassword}<input name="confirmPassword" type="password" minLength="8" maxLength="128" required autoComplete="new-password"/></label><button className="account-secondary-button" disabled={saving}>{t.changePassword}</button></form><article className="account-panel account-form"><div className="account-panel-heading"><div><span className="account-kicker">04 / AUTO NEED</span><h2>{tg.title}</h2></div></div><p className="account-form-note">{tg.description}</p><p className="account-form-note">{telegramLinked?tg.linked:tg.notLinked}</p><form className="account-form" onSubmit={submitTelegramLink}><label>{tg.password}<input name="password" type="password" autoComplete="current-password" required/></label><button className="account-secondary-button" disabled={saving}>{saving?"…":telegramLinked?tg.replace:tg.link}</button></form>{telegramLink&&<div className="account-form"><a className="account-primary-link" href={telegramLink.url} target="_blank" rel="noreferrer">{tg.openBot} ↗</a><button type="button" className="account-secondary-button" onClick={checkTelegramLink} disabled={saving}>{saving?"…":tg.check}</button></div>}{telegramLinked&&<form className="account-form" onSubmit={submitTelegramUnlink}><label>{tg.password}<input name="password" type="password" autoComplete="current-password" required/></label><button className="account-secondary-button" disabled={saving}>{saving?"…":tg.unlink}</button></form>}</article></div></div>}
        {section==="addresses"&&<div className="account-section-body"><form className="account-panel account-address-form" onSubmit={addAddress}><label htmlFor="new-address">{t.addresses}</label><div><input id="new-address" value={addressInput} onChange={event=>setAddressInput(event.target.value)} placeholder={t.addressPlaceholder} required maxLength="240"/><button className="account-primary-button">{t.addAddress}</button></div></form>{addresses.length?<div className="account-address-list">{addresses.map(address=><article className="account-panel account-address" key={address.id}><span>⌖</span><strong>{address.value}</strong><button onClick={()=>removeAddress(address.id)}>{t.remove}</button></article>)}</div>:empty(t.emptyAddresses)}</div>}
        {section==="notifications"&&<div className="account-section-body"><div className="account-panel account-toggle-list"><Preference label={t.notificationsEmail} checked={prefs.email} onChange={value=>updatePrefs("email",value)}/><Preference label={t.notificationsOrders} checked={prefs.orders} onChange={value=>updatePrefs("orders",value)}/></div></div>}
        {section==="settings"&&<div className="account-section-body"><div className="account-panel account-settings-list"><div className="account-select-field"><span>{t.locale}</span><GlassSelect ariaLabel={t.locale} value={lang} onChange={setLang} options={[{value:"ru",label:"Русский"},{value:"ky",label:"Кыргызча"},{value:"en",label:"English"}]}/></div><div className="account-select-field"><span>{t.theme}</span><GlassSelect ariaLabel={t.theme} value={theme} onChange={setTheme} options={[{value:"light",label:t.light},{value:"dark",label:t.dark}]}/></div></div></div>}
        {section==="logout"&&<div className="account-section-body"><div className="account-panel account-logout-panel"><span className="account-logout-icon">↪</span><h2>{t.signOutAsk}</h2><div><button className="account-primary-button" onClick={()=>{safeWrite("user",null);localStorage.removeItem("autoneed-user");location.replace("index.html");}}>{t.yes}</button><button className="account-secondary-button" onClick={()=>changeSection("overview")}>{t.no}</button></div></div></div>}
      </section>
      <aside className="account-sidebar"><div className="account-sidebar-heading"><span className="account-kicker">AUTO NEED</span><small>{t.account}</small></div><div className="account-sidebar-user"><span>{(user.name||user.email||"A").trim().charAt(0).toUpperCase()}</span><div><strong>{user.name||user.email}</strong><small>{user.email}</small></div></div><nav aria-label={t.title}>{sectionKeys.map((key,index)=><button key={key} className={`account-nav-item ${section===key?"active":""} ${key==="logout"?"logout-item":""}`} onClick={()=>changeSection(key)} aria-current={section===key?"page":undefined}><span className="account-nav-icon"><Icon name={icons[index]} size={17}/></span><span>{t.sections[index]}</span>{section===key&&<i>›</i>}</button>)}</nav><div className="account-sidebar-footer"><span><Icon name="bell" size={10}/></span> AutoNeed · 2026</div></aside>
    </main>
    {section==="logout"&&<div className="account-confirm-backdrop" onClick={()=>changeSection("overview")} aria-hidden="true"/>}
    <footer className="account-footer"><a href="index.html">AutoNeed</a><span>{t.privacy}</span><a href="contacts.html">{lang==="en"?"Support":lang==="ky"?"Байланыш":"Поддержка"}</a></footer>
    {notice&&<div className="account-toast" role="status">{notice}</div>}
  </div>;
}

function Preference({label,checked,onChange}){return <label className="account-preference"><span>{label}</span><input type="checkbox" checked={!!checked} onChange={event=>onChange(event.target.checked)}/><i aria-hidden="true"/></label>;}
function OrderList({orders,t,lang}){return <div className="account-order-list">{orders.map((order,index)=><article className="account-order" key={order.id||order.number||index}><div className="account-order-top"><div><small>{t.created} · {prettyDate(order.createdAt||order.created,lang)}</small><strong>№ {order.number||order.id||"—"}</strong></div><span className="account-order-status">{order.status||t.ordered}</span></div><div className="account-order-items">{(order.items||[]).map((item,i)=><div key={i}><span>{item.name||`ID ${item.id}`} × {item.qty||1}</span><b>{item.price?`${new Intl.NumberFormat(lang==="en"?"en-US":"ru-RU").format(item.price*(item.qty||1))} сом`:""}</b></div>)}</div><div className="account-order-total"><span>{t.total}</span><strong>{order.total?`${new Intl.NumberFormat(lang==="en"?"en-US":"ru-RU").format(order.total)} сом`:"—"}</strong></div></article>)}</div>;}

export default Profile;
