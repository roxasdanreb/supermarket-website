(() => {
  const languageIndexes = new Map([
    ['ja', 0],
    ['zh-TW', 1],
    ['fil-PH', 2],
    ['vi', 3],
    ['de', 4],
  ]);
  const supportedLanguages = new Set(['en', ...languageIndexes.keys()]);
  const translations = {
    'ShopNest — Home': ['ShopNest — ホーム', 'ShopNest — 首頁', 'ShopNest — Tahanan', 'ShopNest — Trang chủ', 'ShopNest — Startseite'],
    'ShopNest — Profile': ['ShopNest — プロフィール', 'ShopNest — 個人資料', 'ShopNest — Profile', 'ShopNest — Hồ sơ', 'ShopNest — Profil'],
    'ShopNest — My Orders': ['ShopNest — 注文履歴', 'ShopNest — 我的訂單', 'ShopNest — Mga Order Ko', 'ShopNest — Đơn hàng của tôi', 'ShopNest — Meine Bestellungen'],
    'ShopNest — Help Center': ['ShopNest — ヘルプセンター', 'ShopNest — 說明中心', 'ShopNest — Help Center', 'ShopNest — Trung tâm trợ giúp', 'ShopNest — Hilfe-Center'],
    'ShopNest — Login & Signup': ['ShopNest — ログインと登録', 'ShopNest — 登入與註冊', 'ShopNest — Mag-login at Mag-sign up', 'ShopNest — Đăng nhập và Đăng ký', 'ShopNest — Anmeldung und Registrierung'],
    'ShopNest — Signup': ['ShopNest — 登録', 'ShopNest — 註冊', 'ShopNest — Mag-sign up', 'ShopNest — Đăng ký', 'ShopNest — Registrierung'],
    'ShopNest — Login': ['ShopNest — ログイン', 'ShopNest — 登入', 'ShopNest — Mag-login', 'ShopNest — Đăng nhập', 'ShopNest — Anmeldung'],
    'Main navigation': ['メインナビゲーション', '主導覽列', 'Pangunahing nabigasyon', 'Điều hướng chính', 'Hauptnavigation'],
    'Grocery categories': ['食料品のカテゴリ', '雜貨分類', 'Mga kategorya ng grocery', 'Danh mục hàng tạp hóa', 'Lebensmittelkategorien'],
    'Categories': ['カテゴリ', '分類', 'Mga kategorya', 'Danh mục', 'Kategorien'],
    'Fruits': ['果物', '水果', 'Mga prutas', 'Trái cây', 'Obst'],
    'Vegetables': ['野菜', '蔬菜', 'Mga gulay', 'Rau củ', 'Gemüse'],
    'Drinks': ['飲み物', '飲品', 'Mga inumin', 'Đồ uống', 'Getränke'],
    'Breads & Biscuits': ['パンとビスケット', '麵包與餅乾', 'Tinapay at biskwit', 'Bánh mì và bánh quy', 'Brot & Kekse'],
    'Meats': ['肉類', '肉類', 'Mga karne', 'Thịt', 'Fleisch'],
    'Home': ['ホーム', '首頁', 'Tahanan', 'Trang chủ', 'Startseite'],
    'My Orders': ['注文履歴', '我的訂單', 'Mga Order Ko', 'Đơn hàng của tôi', 'Meine Bestellungen'],
    'Deals': ['セール', '優惠', 'Mga alok', 'Ưu đãi', 'Angebote'],
    'Help Center': ['ヘルプセンター', '說明中心', 'Help Center', 'Trung tâm trợ giúp', 'Hilfe-Center'],
    'Search': ['検索', '搜尋', 'Maghanap', 'Tìm kiếm', 'Suchen'],
    'Search groceries': ['食料品を検索', '搜尋雜貨', 'Maghanap ng grocery', 'Tìm hàng tạp hóa', 'Lebensmittel suchen'],
    'Search groceries...': ['食料品を検索...', '搜尋雜貨...', 'Maghanap ng grocery...', 'Tìm hàng tạp hóa...', 'Lebensmittel suchen...'],
    'Open profile page': ['プロフィールを開く', '開啟個人資料頁面', 'Buksan ang profile', 'Mở trang hồ sơ', 'Profilseite öffnen'],
    'Log out': ['ログアウト', '登出', 'Mag-log out', 'Đăng xuất', 'Abmelden'],
    'Cart': ['カート', '購物車', 'Cart', 'Giỏ hàng', 'Warenkorb'],
    'Fresh finds for': ['新鮮な食材で', '新鮮好物，', 'Mga sariwang paborito para sa', 'Thực phẩm tươi ngon cho', 'Frische Fundstücke für'],
    'a happier home.': ['もっと幸せな毎日を。', '讓家更幸福。', 'mas masayang tahanan.', 'một mái ấm vui vẻ hơn.', 'ein glücklicheres Zuhause.'],
    'Good food, picked with care.': ['心を込めて選んだおいしい食材。', '用心挑選的美味食材。', 'Masasarap na pagkaing pinili nang may pag-aalaga.', 'Thực phẩm ngon được tuyển chọn cẩn thận.', 'Gutes Essen, sorgfältig ausgewählt.'],
    'SHOPNEST OFFERS': ['SHOPNESTのお得情報', 'SHOPNEST 優惠', 'MGA ALOK NG SHOPNEST', 'ƯU ĐÃI SHOPNEST', 'SHOPNEST-ANGEBOTE'],
    'GROCERY VOUCHER': ['食料品クーポン', '雜貨折價券', 'Grocery voucher', 'PHIẾU MUA HÀNG', 'LEBENSMITTEL-GUTSCHEIN'],
    'Spend over': ['ご購入金額が', '消費滿', 'Gumastos nang higit sa', 'Chi tiêu trên', 'Gib mehr als'],
    'and get': ['以上で', '即可獲得', 'at makakuha ng', 'và nhận', 'und erhalte'],
    'Discount voucher': ['割引クーポン', '折價券', 'diskuwento voucher', 'phiếu giảm giá', 'Rabattgutschein'],
    'Browse groceries': ['商品を見る', '瀏覽雜貨', 'Tingnan ang mga grocery', 'Xem hàng tạp hóa', 'Lebensmittel ansehen'],
    'WELCOME OFFER': ['新規のお客様特典', '新客優惠', 'WELCOME OFFER', 'ƯU ĐÃI CHÀO MỪNG', 'WILLKOMMENSANGEBOT'],
    '15% off when purchasing': ['購入時に15%オフ', '購買即可享 15% 折扣', '15% diskuwento sa pagbili', 'Giảm 15% khi mua hàng', '15 % Rabatt beim Einkauf'],
    'off': ['オフ', '折扣', 'diskuwento', 'giảm giá', 'Rabatt'],
    'New users only': ['新規ユーザー限定', '限新用戶', 'Para lamang sa mga bagong user', 'Chỉ dành cho người dùng mới', 'Nur für neue Nutzer'],
    'Offers are examples for this demo and are not applied at checkout.': ['これらの特典はデモ用の例で、チェックアウト時には適用されません。', '優惠內容僅供示範，結帳時不會套用。', 'Halimbawa lamang ang mga alok na ito at hindi inilalapat sa pag-checkout.', 'Ưu đãi chỉ là ví dụ cho bản demo và không áp dụng khi thanh toán.', 'Diese Angebote dienen nur als Beispiele und werden beim Bezahlvorgang nicht angewendet.'],
    'Close': ['閉じる', '關閉', 'Isara', 'Đóng', 'Schließen'],
    'Close product details': ['商品詳細を閉じる', '關閉商品詳情', 'Isara ang detalye ng produkto', 'Đóng chi tiết sản phẩm', 'Produktdetails schließen'],
    'Fresh picks, ready for your basket.': ['新鮮な商品をカートにどうぞ。', '新鮮好物，準備放入購物籃。', 'Sariwang pili, handa na sa iyong basket.', 'Thực phẩm tươi ngon, sẵn sàng cho giỏ hàng.', 'Frische Auswahl, bereit für deinen Einkaufskorb.'],
    'Quantity': ['数量', '數量', 'Dami', 'Số lượng', 'Menge'],
    'Select product quantity': ['商品の数量を選択', '選擇商品數量', 'Pumili ng dami ng produkto', 'Chọn số lượng sản phẩm', 'Produktmenge auswählen'],
    'Decrease quantity': ['数量を減らす', '減少數量', 'Bawasan ang dami', 'Giảm số lượng', 'Menge verringern'],
    'Increase quantity': ['数量を増やす', '增加數量', 'Dagdagan ang dami', 'Tăng số lượng', 'Menge erhöhen'],
    'Add to Cart': ['カートに追加', '加入購物車', 'Idagdag sa Cart', 'Thêm vào giỏ hàng', 'In den Warenkorb'],
    'ShopNest checkout': ['ShopNest チェックアウト', 'ShopNest 結帳', 'ShopNest checkout', 'Thanh toán ShopNest', 'ShopNest-Kasse'],
    'Your Items': ['カートの商品', '您的商品', 'Mga Item Mo', 'Sản phẩm của bạn', 'Deine Artikel'],
    'Subtotal': ['小計', '小計', 'Subtotal', 'Tạm tính', 'Zwischensumme'],
    'Prices are in PHP. Delivery and payment are not included.': ['価格はフィリピンペソです。配送料と支払いは含まれません。', '價格以菲律賓披索計算，不包含運費與付款。', 'Nasa PHP ang mga presyo. Hindi kasama ang delivery at bayad.', 'Giá tính bằng PHP. Chưa bao gồm giao hàng và thanh toán.', 'Preise in PHP. Lieferung und Zahlung sind nicht enthalten.'],
    'Checkout': ['レジに進む', '前往結帳', 'Mag-checkout', 'Thanh toán', 'Zur Kasse'],
    'Back': ['戻る', '返回', 'Bumalik', 'Quay lại', 'Zurück'],
    'Order Summary': ['注文概要', '訂單摘要', 'Buod ng Order', 'Tóm tắt đơn hàng', 'Bestellübersicht'],
    'Close checkout': ['チェックアウトを閉じる', '關閉結帳', 'Isara ang checkout', 'Đóng thanh toán', 'Kasse schließen'],
    'Delivery address': ['配送先住所', '配送地址', 'Address ng paghahatid', 'Địa chỉ giao hàng', 'Lieferadresse'],
    'Name': ['名前', '姓名', 'Pangalan', 'Tên', 'Name'],
    'Phone number': ['電話番号', '電話號碼', 'Numero ng telepono', 'Số điện thoại', 'Telefonnummer'],
    'Street address': ['住所', '街道地址', 'Address', 'Địa chỉ đường phố', 'Straße und Hausnummer'],
    'Your items': ['商品', '您的商品', 'Mga item mo', 'Sản phẩm của bạn', 'Deine Artikel'],
    'Order Details': ['注文詳細', '訂單詳情', 'Mga Detalye ng Order', 'Chi tiết đơn hàng', 'Bestelldetails'],
    'Item total': ['商品合計', '商品總額', 'Kabuuan ng item', 'Tổng tiền hàng', 'Artikel gesamt'],
    'Delivery fee': ['配送料', '運費', 'Bayad sa paghahatid', 'Phí giao hàng', 'Liefergebühr'],
    'Not available': ['利用できません', '無法使用', 'Hindi available', 'Không khả dụng', 'Nicht verfügbar'],
    'No delivery fee or payment is processed by this browser demo.': ['このブラウザデモでは配送料や支払いは処理されません。', '此瀏覽器示範不會處理運費或付款。', 'Hindi pinoproseso ng browser demo na ito ang delivery fee o bayad.', 'Bản demo trình duyệt này không xử lý phí giao hàng hay thanh toán.', 'Diese Browser-Demo verarbeitet weder Liefergebühren noch Zahlungen.'],
    'Payment Method': ['支払い方法', '付款方式', 'Paraan ng Pagbabayad', 'Phương thức thanh toán', 'Zahlungsmethode'],
    'Cash on delivery': ['代金引換', '貨到付款', 'Cash on delivery', 'Thanh toán khi nhận hàng', 'Nachnahme'],
    'Available': ['利用可能', '可用', 'Available', 'Có sẵn', 'Verfügbar'],
    'Credit / debit card': ['クレジットカード／デビットカード', '信用卡／簽帳金融卡', 'Credit / debit card', 'Thẻ tín dụng / ghi nợ', 'Kredit-/Debitkarte'],
    'Unavailable': ['利用不可', '無法使用', 'Hindi available', 'Không khả dụng', 'Nicht verfügbar'],
    'Bank account': ['銀行口座', '銀行帳戶', 'Bank account', 'Tài khoản ngân hàng', 'Bankkonto'],
    'Place order': ['注文する', '送出訂單', 'Ilagay ang order', 'Đặt hàng', 'Bestellung aufgeben'],
    'Return to shopping': ['買い物に戻る', '返回購物', 'Bumalik sa pamimili', 'Quay lại mua sắm', 'Weiter einkaufen'],
    'Order submitted': ['注文を送信しました', '訂單已送出', 'Naipadala ang order', 'Đã gửi đơn hàng', 'Bestellung übermittelt'],
    'Your order has been saved.': ['注文を保存しました。', '已儲存您的訂單。', 'Na-save na ang iyong order.', 'Đơn hàng của bạn đã được lưu.', 'Deine Bestellung wurde gespeichert.'],
    'View order': ['注文を見る', '查看訂單', 'Tingnan ang order', 'Xem đơn hàng', 'Bestellung ansehen'],
    'Go to My Orders': ['注文履歴へ', '前往我的訂單', 'Pumunta sa Mga Order Ko', 'Đi đến Đơn hàng của tôi', 'Zu „Meine Bestellungen“'],
    'Order Placed': ['注文完了', '已下訂單', 'Na-place na ang Order', 'Đã đặt hàng', 'Bestellung aufgegeben'],
    'Close order details': ['注文詳細を閉じる', '關閉訂單詳情', 'Isara ang detalye ng order', 'Đóng chi tiết đơn hàng', 'Bestelldetails schließen'],
    'Featured Products': ['おすすめ商品', '精選商品', 'Mga Tampok na Produkto', 'Sản phẩm nổi bật', 'Empfohlene Produkte'],
    'Profile': ['プロフィール', '個人資料', 'Profile', 'Hồ sơ', 'Profil'],
    'Personal information': ['個人情報', '個人資訊', 'Personal na impormasyon', 'Thông tin cá nhân', 'Persönliche Informationen'],
    'Password': ['パスワード', '密碼', 'Password', 'Mật khẩu', 'Passwort'],
    'Track Order': ['注文を追跡', '追蹤訂單', 'Subaybayan ang Order', 'Theo dõi đơn hàng', 'Bestellung verfolgen'],
    'Language identification': ['言語設定', '語言設定', 'Pagpili ng wika', 'Chọn ngôn ngữ', 'Sprachauswahl'],
    'Shopping Cart': ['ショッピングカート', '購物車', 'Shopping Cart', 'Giỏ hàng', 'Einkaufswagen'],
    'SHOPNEST ACCOUNT': ['SHOPNESTアカウント', 'SHOPNEST 帳戶', 'SHOPNEST ACCOUNT', 'TÀI KHOẢN SHOPNEST', 'SHOPNEST-KONTO'],
    'Manage the details used for your ShopNest profile.': ['ShopNestプロフィールに使用する情報を管理します。', '管理 ShopNest 個人資料使用的資訊。', 'Pamahalaan ang mga detalye ng iyong ShopNest profile.', 'Quản lý thông tin dùng cho hồ sơ ShopNest.', 'Verwalte die Angaben für dein ShopNest-Profil.'],
    'Nickname': ['ニックネーム', '暱稱', 'Palayaw', 'Biệt danh', 'Spitzname'],
    'Choose photo': ['写真を選択', '選擇照片', 'Pumili ng larawan', 'Chọn ảnh', 'Foto auswählen'],
    'Change photo': ['写真を変更', '更換照片', 'Palitan ang larawan', 'Đổi ảnh', 'Foto ändern'],
    'Choose an image under 5 MB to personalize your account.': ['5 MB未満の画像を選んでアカウントをカスタマイズしてください。', '選擇小於 5 MB 的圖片來個人化帳戶。', 'Pumili ng larawang wala pang 5 MB para i-personalize ang account.', 'Chọn ảnh dưới 5 MB để cá nhân hóa tài khoản.', 'Wähle ein Bild unter 5 MB, um dein Konto zu personalisieren.'],
    'Remove photo': ['写真を削除', '移除照片', 'Alisin ang larawan', 'Xóa ảnh', 'Foto entfernen'],
    'Account email': ['アカウントのメールアドレス', '帳戶電子郵件', 'Email ng account', 'Email tài khoản', 'Konto-E-Mail'],
    'Personal details': ['個人情報', '個人詳細資料', 'Personal na detalye', 'Thông tin cá nhân', 'Persönliche Angaben'],
    'Keep your contact information up to date.': ['連絡先情報を最新の状態に保ちましょう。', '請保持聯絡資訊為最新狀態。', 'Panatilihing napapanahon ang iyong impormasyon sa pakikipag-ugnayan.', 'Hãy cập nhật thông tin liên hệ của bạn.', 'Halte deine Kontaktdaten aktuell.'],
    'Age': ['年齢', '年齡', 'Edad', 'Tuổi', 'Alter'],
    '(optional)': ['（任意）', '（選填）', '(opsyonal)', '(không bắt buộc)', '(optional)'],
    'Address': ['住所', '地址', 'Address', 'Địa chỉ', 'Adresse'],
    'Contact number': ['連絡先電話番号', '聯絡電話', 'Numero ng contact', 'Số liên hệ', 'Telefonnummer'],
    'Save changes': ['変更を保存', '儲存變更', 'I-save ang mga pagbabago', 'Lưu thay đổi', 'Änderungen speichern'],
    'Your details': ['あなたの情報', '您的資料', 'Iyong mga detalye', 'Thông tin của bạn', 'Deine Angaben'],
    'Your saved information is shown below.': ['保存した情報を以下に表示します。', '以下為您已儲存的資訊。', 'Nasa ibaba ang iyong na-save na impormasyon.', 'Thông tin đã lưu được hiển thị bên dưới.', 'Deine gespeicherten Angaben stehen unten.'],
    'Not provided': ['未入力', '未提供', 'Hindi ibinigay', 'Chưa cung cấp', 'Nicht angegeben'],
    'Edit details': ['情報を編集', '編輯資料', 'I-edit ang mga detalye', 'Chỉnh sửa thông tin', 'Angaben bearbeiten'],
    'Change password': ['パスワードを変更', '變更密碼', 'Palitan ang password', 'Đổi mật khẩu', 'Passwort ändern'],
    "Choose a password you don't use anywhere else.": ['他の場所では使っていないパスワードを選んでください。', '請選擇未在其他地方使用的密碼。', 'Pumili ng password na hindi mo ginagamit sa iba.', 'Hãy chọn mật khẩu chưa dùng ở nơi khác.', 'Wähle ein Passwort, das du sonst nirgendwo verwendest.'],
    'Current password': ['現在のパスワード', '目前密碼', 'Kasalukuyang password', 'Mật khẩu hiện tại', 'Aktuelles Passwort'],
    'Enter your current password': ['現在のパスワードを入力', '輸入目前密碼', 'Ilagay ang kasalukuyang password', 'Nhập mật khẩu hiện tại', 'Aktuelles Passwort eingeben'],
    'New password': ['新しいパスワード', '新密碼', 'Bagong password', 'Mật khẩu mới', 'Neues Passwort'],
    'Enter a new password (at least 6 characters)': ['新しいパスワードを入力（6文字以上）', '輸入新密碼（至少 6 個字元）', 'Maglagay ng bagong password (hindi bababa sa 6 na character)', 'Nhập mật khẩu mới (ít nhất 6 ký tự)', 'Neues Passwort eingeben (mindestens 6 Zeichen)'],
    'Confirm new password': ['新しいパスワードを確認', '確認新密碼', 'Kumpirmahin ang bagong password', 'Xác nhận mật khẩu mới', 'Neues Passwort bestätigen'],
    'Enter your new password again': ['新しいパスワードをもう一度入力', '再次輸入新密碼', 'Ilagay muli ang bagong password', 'Nhập lại mật khẩu mới', 'Neues Passwort erneut eingeben'],
    'Show password': ['パスワードを表示', '顯示密碼', 'Ipakita ang password', 'Hiện mật khẩu', 'Passwort anzeigen'],
    'Hide password': ['パスワードを隠す', '隱藏密碼', 'Itago ang password', 'Ẩn mật khẩu', 'Passwort ausblenden'],
    'A password-change notification will be sent to': ['パスワード変更の通知を送信します：', '密碼變更通知將寄送至', 'Magpapadala ng abiso sa pagpapalit ng password sa', 'Thông báo đổi mật khẩu sẽ được gửi đến', 'Eine Benachrichtigung zur Passwortänderung wird gesendet an'],
    'Update password': ['パスワードを更新', '更新密碼', 'I-update ang password', 'Cập nhật mật khẩu', 'Passwort aktualisieren'],
    'Your password is never included in the email. This demo saves account details in this browser only; use a secure server-based account system for a real store.': ['メールにパスワードが含まれることはありません。このデモではアカウント情報をこのブラウザーにのみ保存します。実際の店舗では安全なサーバー型アカウントシステムを使用してください。', '電子郵件不會包含您的密碼。此示範僅將帳戶資料儲存在此瀏覽器；正式商店請使用安全的伺服器帳戶系統。', 'Hindi isinasama ang password sa email. Sa browser lang na ito sine-save ng demo ang account details; gumamit ng secure na server-based account system para sa totoong tindahan.', 'Email không bao giờ chứa mật khẩu. Bản demo chỉ lưu thông tin tài khoản trong trình duyệt này; hãy dùng hệ thống tài khoản an toàn trên máy chủ cho cửa hàng thực tế.', 'Dein Passwort wird niemals in die E-Mail aufgenommen. Diese Demo speichert Kontodaten nur in diesem Browser; für einen echten Shop ist ein sicheres serverbasiertes Kontosystem erforderlich.'],
    'SHOPNEST DELIVERY': ['SHOPNEST配送', 'SHOPNEST 配送', 'SHOPNEST DELIVERY', 'GIAO HÀNG SHOPNEST', 'SHOPNEST-LIEFERUNG'],
    'Would you like to track an order?': ['注文を追跡しますか？', '要追蹤訂單嗎？', 'Gusto mo bang subaybayan ang order?', 'Bạn muốn theo dõi đơn hàng không?', 'Möchtest du eine Bestellung verfolgen?'],
    'View the latest order saved in this browser.': ['このブラウザーに保存された最新の注文を表示します。', '查看儲存在此瀏覽器的最新訂單。', 'Tingnan ang pinakabagong order na na-save sa browser na ito.', 'Xem đơn hàng mới nhất được lưu trong trình duyệt này.', 'Zeige die neueste in diesem Browser gespeicherte Bestellung an.'],
    'No': ['いいえ', '否', 'Hindi', 'Không', 'Nein'],
    'Yes': ['はい', '是', 'Oo', 'Có', 'Ja'],
    'Go back': ['戻る', '返回', 'Bumalik', 'Quay lại', 'Zurück'],
    'Track order': ['注文を追跡', '追蹤訂單', 'Subaybayan ang order', 'Theo dõi đơn hàng', 'Bestellung verfolgen'],
    'Order details and progress': ['注文の詳細と進行状況', '訂單詳情與進度', 'Mga detalye at progreso ng order', 'Chi tiết và tiến độ đơn hàng', 'Bestelldetails und Fortschritt'],
    'PREFERENCES': ['設定', '偏好設定', 'MGA PREFERENCE', 'TÙY CHỌN', 'EINSTELLUNGEN'],
    'Choose your language': ['言語を選択', '選擇語言', 'Piliin ang iyong wika', 'Chọn ngôn ngữ', 'Sprache auswählen'],
    'Choose the language you want to use across ShopNest.': ['ShopNest全体で使用する言語を選択してください。', '選擇您要在整個 ShopNest 使用的語言。', 'Piliin ang wikang gagamitin sa buong ShopNest.', 'Chọn ngôn ngữ bạn muốn dùng trên toàn bộ ShopNest.', 'Wähle die Sprache, die du auf der gesamten ShopNest-Website verwenden möchtest.'],
    'Set your language': ['言語を設定', '設定語言', 'Itakda ang iyong wika', 'Đặt ngôn ngữ', 'Sprache festlegen'],
    'Available languages': ['利用可能な言語', '可用語言', 'Mga available na wika', 'Ngôn ngữ hiện có', 'Verfügbare Sprachen'],
    'English': ['英語', '英文', 'Ingles', 'Tiếng Anh', 'Englisch'],
    'Japanese': ['日本語', '日文', 'Hapones', 'Tiếng Nhật', 'Japanisch'],
    'Taiwanese': ['台湾華語', '台灣中文', 'Taiwanese', 'Tiếng Hoa Đài Loan', 'Taiwanesisch'],
    'Filipino': ['フィリピン語', '菲律賓語', 'Filipino', 'Tiếng Filipino', 'Filipino'],
    'Vietnamese': ['ベトナム語', '越南語', 'Vietnamese', 'Tiếng Việt', 'Vietnamesisch'],
    'German': ['ドイツ語', '德文', 'Aleman', 'Tiếng Đức', 'Deutsch'],
    'Your language preference has been saved.': ['言語設定を保存しました。', '已儲存您的語言偏好設定。', 'Na-save na ang iyong kagustuhan sa wika.', 'Đã lưu tùy chọn ngôn ngữ của bạn.', 'Deine Spracheinstellung wurde gespeichert.'],
    'This language option is unavailable. Please choose another language.': ['この言語は利用できません。別の言語を選択してください。', '此語言選項無法使用，請選擇其他語言。', 'Hindi available ang wikang ito. Pumili ng iba.', 'Ngôn ngữ này không khả dụng. Vui lòng chọn ngôn ngữ khác.', 'Diese Sprache ist nicht verfügbar. Bitte wähle eine andere.'],
    'Your language preference could not be saved. Check this browser’s storage and try again.': ['言語設定を保存できませんでした。ブラウザーのストレージを確認して、もう一度お試しください。', '無法儲存語言偏好設定。請檢查此瀏覽器的儲存空間後再試。', 'Hindi na-save ang kagustuhan sa wika. Tingnan ang storage ng browser at subukan muli.', 'Không thể lưu tùy chọn ngôn ngữ. Hãy kiểm tra bộ nhớ trình duyệt rồi thử lại.', 'Deine Spracheinstellung konnte nicht gespeichert werden. Prüfe den Browserspeicher und versuche es erneut.'],
    'YOUR SHOPNEST ACCOUNT': ['あなたのSHOPNESTアカウント', '您的 SHOPNEST 帳戶', 'IYONG SHOPNEST ACCOUNT', 'TÀI KHOẢN SHOPNEST CỦA BẠN', 'DEIN SHOPNEST-KONTO'],
    'Review your purchases and open any order for its details.': ['購入履歴を確認し、注文を開いて詳細を表示できます。', '查看購買紀錄並開啟訂單以檢視詳情。', 'Suriin ang mga binili at buksan ang order para sa detalye nito.', 'Xem lại giao dịch mua và mở đơn hàng để xem chi tiết.', 'Sieh deine Einkäufe durch und öffne eine Bestellung für Details.'],
    'Order details': ['注文詳細', '訂單詳情', 'Mga detalye ng order', 'Chi tiết đơn hàng', 'Bestelldetails'],
    'No orders yet': ['注文はまだありません', '目前沒有訂單', 'Wala pang mga order', 'Chưa có đơn hàng', 'Noch keine Bestellungen'],
    'Your placed orders will appear here, ready to view whenever you need them.': ['注文した商品はこちらに表示され、いつでも確認できます。', '您下的訂單會顯示於此，方便隨時查看。', 'Lalabas dito ang mga order mo para matingnan anumang oras.', 'Các đơn hàng đã đặt sẽ hiển thị ở đây để bạn xem bất cứ lúc nào.', 'Deine Bestellungen erscheinen hier und können jederzeit angesehen werden.'],
    'Shop groceries': ['食料品を購入', '選購雜貨', 'Mamili ng grocery', 'Mua hàng tạp hóa', 'Lebensmittel einkaufen'],
    'Remove': ['削除', '移除', 'Alisin', 'Xóa', 'Entfernen'],
    'Order progress': ['注文の進行状況', '訂單進度', 'Progreso ng order', 'Tiến trình đơn hàng', 'Bestellfortschritt'],
    'Order received': ['注文を受け付けました', '已收到訂單', 'Natanggap ang order', 'Đã nhận đơn hàng', 'Bestellung eingegangen'],
    'Preparing your order': ['注文を準備しています', '正在準備您的訂單', 'Inihahanda ang iyong order', 'Đang chuẩn bị đơn hàng', 'Bestellung wird vorbereitet'],
    'Out for delivery': ['配達中', '配送中', 'Ihahatid na', 'Đang giao hàng', 'Wird zugestellt'],
    'Delivered': ['配達済み', '已送達', 'Naihatid na', 'Đã giao', 'Zugestellt'],
    'Waiting for a store update.': ['店舗からの更新を待っています。', '等待商店更新。', 'Naghihintay ng update mula sa tindahan.', 'Đang chờ cửa hàng cập nhật.', 'Wartet auf eine Aktualisierung des Geschäfts.'],
    'Complete': ['完了', '完成', 'Kumpleto', 'Hoàn tất', 'Abgeschlossen'],
    'This order is saved in this browser. Live courier location and delivery updates are not connected.': ['この注文はこのブラウザーに保存されています。配送業者の位置情報や配送状況の更新には接続されていません。', '此訂單儲存在此瀏覽器中，尚未連結即時貨運位置與配送更新。', 'Naka-save ang order na ito sa browser na ito. Hindi nakakonekta ang live courier location at delivery updates.', 'Đơn hàng này được lưu trong trình duyệt. Chưa kết nối vị trí người giao hàng và cập nhật giao hàng trực tiếp.', 'Diese Bestellung ist in diesem Browser gespeichert. Live-Standort und Lieferupdates des Kurierdienstes sind nicht verbunden.'],
    'Order submitted successfully': ['注文を送信しました', '訂單已成功送出', 'Matagumpay na naipadala ang order', 'Đã gửi đơn hàng thành công', 'Bestellung erfolgreich übermittelt'],
    'Your order is saved. Follow its status below.': ['注文を保存しました。以下で状況を確認できます。', '已儲存您的訂單，請在下方追蹤狀態。', 'Na-save na ang order mo. Subaybayan ang status nito sa ibaba.', 'Đơn hàng đã được lưu. Theo dõi trạng thái bên dưới.', 'Deine Bestellung ist gespeichert. Verfolge den Status unten.'],
    'Items in this order': ['この注文の商品', '此訂單中的商品', 'Mga item sa order na ito', 'Sản phẩm trong đơn hàng này', 'Artikel in dieser Bestellung'],
    'Total': ['合計', '總計', 'Kabuuan', 'Tổng cộng', 'Gesamt'],
    'Browse all groceries': ['すべての商品を見る', '瀏覽所有雜貨', 'Tingnan lahat ng grocery', 'Xem tất cả hàng tạp hóa', 'Alle Lebensmittel ansehen'],
    'How can we help?': ['お困りですか？', '需要什麼協助？', 'Paano kami makakatulong?', 'Chúng tôi có thể giúp gì?', 'Wie können wir helfen?'],
    'Find quick answers about browsing, products, your cart, and your account.': ['商品、カート、アカウントに関する回答をすぐに見つけられます。', '快速查找瀏覽商品、購物車及帳戶相關問題的解答。', 'Maghanap ng mabilis na sagot tungkol sa pag-browse, produkto, cart, at account.', 'Tìm câu trả lời nhanh về duyệt sản phẩm, giỏ hàng và tài khoản.', 'Finde schnelle Antworten zu Produkten, Warenkorb und Konto.'],
    'Search help topics': ['ヘルプを検索', '搜尋說明主題', 'Maghanap ng mga paksa ng tulong', 'Tìm chủ đề trợ giúp', 'Hilfethemen suchen'],
    'Search help topics...': ['ヘルプを検索...', '搜尋說明主題...', 'Maghanap ng mga paksa ng tulong...', 'Tìm chủ đề trợ giúp...', 'Hilfethemen suchen...'],
    'Browse help topics': ['ヘルプトピックを閲覧', '瀏覽說明主題', 'Mag-browse ng mga paksa ng tulong', 'Duyệt các chủ đề trợ giúp', 'Hilfethemen durchsuchen'],
    'Profile sections': ['プロフィール項目', '個人資料區段', 'Mga seksyon ng profile', 'Các mục hồ sơ', 'Profilbereiche'],
    'Profile settings': ['プロフィール設定', '個人資料設定', 'Mga setting ng profile', 'Cài đặt hồ sơ', 'Profileinstellungen'],
    'Profile picture and account nickname': ['プロフィール写真とアカウントのニックネーム', '個人資料照片與帳戶暱稱', 'Profile picture at nickname ng account', 'Ảnh hồ sơ và biệt danh tài khoản', 'Profilbild und Kontospitzname'],
    'Profile picture preview': ['プロフィール写真のプレビュー', '個人資料照片預覽', 'Preview ng profile picture', 'Xem trước ảnh hồ sơ', 'Vorschau des Profilbilds'],
    'Saved personal information': ['保存された個人情報', '已儲存的個人資訊', 'Na-save na personal na impormasyon', 'Thông tin cá nhân đã lưu', 'Gespeicherte persönliche Informationen'],
    'Password notification submission': ['パスワード通知の送信', '密碼通知提交', 'Pagpapadala ng abiso sa password', 'Gửi thông báo mật khẩu', 'Übermittlung der Passwortbenachrichtigung'],
    'No, return to your profile': ['いいえ、プロフィールに戻る', '否，返回個人資料', 'Hindi, bumalik sa profile', 'Không, quay lại hồ sơ', 'Nein, zurück zum Profil'],
    'Go back to personal information': ['個人情報に戻る', '返回個人資訊', 'Bumalik sa personal na impormasyon', 'Quay lại thông tin cá nhân', 'Zurück zu den persönlichen Informationen'],
    'Your profile photo': ['プロフィール写真', '個人資料照片', 'Profile photo mo', 'Ảnh hồ sơ của bạn', 'Dein Profilbild'],
    'View your ShopNest order history and order details.': ['ShopNestの注文履歴と注文詳細を表示します。', '查看 ShopNest 訂單紀錄與訂單詳情。', 'Tingnan ang history at detalye ng mga order sa ShopNest.', 'Xem lịch sử và chi tiết đơn hàng ShopNest.', 'Zeige deinen ShopNest-Bestellverlauf und Bestelldetails an.'],
    'ShopNest Help Center: answers about shopping, products, your cart, and account.': ['ShopNestヘルプセンター：買い物、商品、カート、アカウントに関する回答。', 'ShopNest 說明中心：購物、商品、購物車與帳戶相關解答。', 'ShopNest Help Center: mga sagot tungkol sa pamimili, produkto, cart, at account.', 'Trung tâm trợ giúp ShopNest: giải đáp về mua sắm, sản phẩm, giỏ hàng và tài khoản.', 'ShopNest Hilfe-Center: Antworten zu Einkauf, Produkten, Warenkorb und Konto.'],
    'Some saved cart items were invalid and have been removed.': ['保存されたカートの商品に無効な項目があったため削除しました。', '已移除購物車中無效的已儲存商品。', 'May invalid na item sa na-save na cart at inalis ang mga ito.', 'Một số mặt hàng đã lưu trong giỏ không hợp lệ và đã bị xóa.', 'Einige ungültige gespeicherte Warenkorbartikel wurden entfernt.'],
    'Your saved cart could not be loaded. You can still add items to a new cart.': ['保存されたカートを読み込めませんでした。新しいカートに商品を追加できます。', '無法載入已儲存的購物車，您仍可將商品加入新的購物車。', 'Hindi ma-load ang na-save na cart. Maaari ka pa ring magdagdag ng item sa bagong cart.', 'Không thể tải giỏ hàng đã lưu. Bạn vẫn có thể thêm sản phẩm vào giỏ mới.', 'Dein gespeicherter Warenkorb konnte nicht geladen werden. Du kannst weiterhin Artikel zu einem neuen Warenkorb hinzufügen.'],
    'Your cart is available on this page but could not be saved in this browser.': ['このページではカートを利用できますが、このブラウザーに保存できませんでした。', '此頁面仍可使用購物車，但無法儲存至此瀏覽器。', 'Magagamit ang cart sa page na ito pero hindi ito na-save sa browser.', 'Giỏ hàng vẫn dùng được trên trang này nhưng không thể lưu trong trình duyệt.', 'Der Warenkorb ist auf dieser Seite verfügbar, konnte aber nicht in diesem Browser gespeichert werden.'],
    'Saved order data is invalid. Please place a new order to continue.': ['保存された注文データが無効です。続行するには新しい注文を行ってください。', '已儲存的訂單資料無效，請下新訂單以繼續。', 'Invalid ang na-save na order data. Maglagay ng bagong order para magpatuloy.', 'Dữ liệu đơn hàng đã lưu không hợp lệ. Hãy đặt đơn hàng mới để tiếp tục.', 'Gespeicherte Bestelldaten sind ungültig. Gib eine neue Bestellung auf, um fortzufahren.'],
    'Saved order data is incomplete. Please place a new order to continue.': ['保存された注文データが不完全です。続行するには新しい注文を行ってください。', '已儲存的訂單資料不完整，請下新訂單以繼續。', 'Hindi kumpleto ang na-save na order data. Maglagay ng bagong order para magpatuloy.', 'Dữ liệu đơn hàng đã lưu chưa đầy đủ. Hãy đặt đơn hàng mới để tiếp tục.', 'Gespeicherte Bestelldaten sind unvollständig. Gib eine neue Bestellung auf, um fortzufahren.'],
    'The saved order has an unsupported status. Please check again later.': ['保存された注文のステータスはサポートされていません。後でもう一度ご確認ください。', '已儲存訂單的狀態不受支援，請稍後再確認。', 'Hindi suportado ang status ng na-save na order. Tingnan muli mamaya.', 'Trạng thái đơn hàng đã lưu không được hỗ trợ. Vui lòng kiểm tra lại sau.', 'Der Status der gespeicherten Bestellung wird nicht unterstützt. Bitte prüfe ihn später erneut.'],
    'This order is stored in this browser. Live courier location and delivery updates are not connected.': ['この注文はこのブラウザーに保存されています。配送業者の位置情報や配送状況の更新には接続されていません。', '此訂單儲存在此瀏覽器中，尚未連結即時貨運位置與配送更新。', 'Naka-store ang order na ito sa browser na ito. Hindi nakakonekta ang live courier location at delivery updates.', 'Đơn hàng này được lưu trong trình duyệt. Chưa kết nối vị trí người giao hàng và cập nhật trực tiếp.', 'Diese Bestellung ist in diesem Browser gespeichert. Live-Standort und Lieferupdates des Kurierdienstes sind nicht verbunden.'],
    'About this ShopNest demo': ['ShopNestデモについて', '關於 ShopNest 示範', 'Tungkol sa ShopNest demo', 'Giới thiệu bản demo ShopNest', 'Über diese ShopNest-Demo'],
    'About this demo': ['このデモについて', '關於此示範', 'Tungkol sa demo na ito', 'Giới thiệu bản demo này', 'Über diese Demo'],
    'ShopNest is a front-end shopping demo. Checkout saves orders in this browser but does not process payments or create real deliveries. Live courier updates are not connected.': ['ShopNestはフロントエンドのショッピングデモです。チェックアウトで注文はこのブラウザーに保存されますが、支払いや実際の配送は処理されません。配送業者のリアルタイム更新には接続されていません。', 'ShopNest 是前端購物示範。結帳會將訂單儲存在此瀏覽器，但不會處理付款或建立實際配送，也未連結貨運即時更新。', 'Front-end shopping demo ang ShopNest. Sine-save ng checkout ang order sa browser na ito pero hindi nagpoproseso ng bayad o totoong delivery. Hindi nakakonekta ang live courier updates.', 'ShopNest là bản demo mua sắm giao diện người dùng. Đơn hàng được lưu trong trình duyệt nhưng không xử lý thanh toán hay giao hàng thật. Chưa kết nối cập nhật từ đơn vị vận chuyển.', 'ShopNest ist eine Frontend-Shopping-Demo. Bestellungen werden in diesem Browser gespeichert, aber Zahlungen und echte Lieferungen werden nicht verarbeitet. Live-Kurierupdates sind nicht verbunden.'],
    'Shopping & checkout': ['買い物とチェックアウト', '購物與結帳', 'Pamimili at checkout', 'Mua sắm và thanh toán', 'Einkauf & Kasse'],
    'Browse products and use your cart': ['商品を閲覧してカートを使う', '瀏覽商品並使用購物車', 'Mag-browse ng produkto at gamitin ang cart', 'Duyệt sản phẩm và sử dụng giỏ hàng', 'Produkte ansehen und Warenkorb verwenden'],
    'Products & categories': ['商品とカテゴリ', '商品與分類', 'Mga produkto at kategorya', 'Sản phẩm và danh mục', 'Produkte & Kategorien'],
    'Find items and understand listings': ['商品を見つけて商品情報を確認', '尋找商品並了解商品資訊', 'Maghanap ng item at unawain ang mga listing', 'Tìm sản phẩm và hiểu thông tin niêm yết', 'Artikel finden und Angebote verstehen'],
    'Account & password': ['アカウントとパスワード', '帳戶與密碼', 'Account at password', 'Tài khoản và mật khẩu', 'Konto & Passwort'],
    'Profile and demo account details': ['プロフィールとデモアカウントの詳細', '個人資料與示範帳戶詳情', 'Profile at detalye ng demo account', 'Hồ sơ và thông tin tài khoản demo', 'Profil und Demo-Kontodaten'],
    'Orders & delivery': ['注文と配送', '訂單與配送', 'Mga order at delivery', 'Đơn hàng và giao hàng', 'Bestellungen & Lieferung'],
    'What to expect from this demo': ['このデモで利用できる機能', '此示範的功能說明', 'Ano ang aasahan sa demo na ito', 'Những gì có trong bản demo này', 'Was dich bei dieser Demo erwartet'],
    'HELP & GUIDES': ['ヘルプとガイド', '說明與指南', 'TULONG AT MGA GABAY', 'TRỢ GIÚP & HƯỚNG DẪN', 'HILFE & ANLEITUNGEN'],
    'Frequently asked questions': ['よくある質問', '常見問題', 'Mga madalas itanong', 'Câu hỏi thường gặp', 'Häufig gestellte Fragen'],
    'Choose a topic or search for an answer.': ['トピックを選択するか、回答を検索してください。', '選擇主題或搜尋答案。', 'Pumili ng paksa o maghanap ng sagot.', 'Chọn chủ đề hoặc tìm câu trả lời.', 'Wähle ein Thema oder suche nach einer Antwort.'],
    'No answers match that search. Try another word, such as “cart” or “password”.': ['一致する回答はありません。「カート」や「パスワード」など別の語句をお試しください。', '沒有符合搜尋內容的答案。請嘗試其他字詞，例如「購物車」或「密碼」。', 'Walang tugmang sagot. Subukan ang ibang salita gaya ng “cart” o “password”.', 'Không có câu trả lời phù hợp. Hãy thử từ khác như “giỏ hàng” hoặc “mật khẩu”.', 'Keine passenden Antworten gefunden. Versuche ein anderes Wort, etwa „Warenkorb“ oder „Passwort“.'],
    'How do I add groceries to my cart?': ['商品をカートに追加するには？', '如何將雜貨加入購物車？', 'Paano magdagdag ng grocery sa cart?', 'Làm cách nào để thêm hàng vào giỏ?', 'Wie lege ich Lebensmittel in den Warenkorb?'],
    'Choose a category on the home page, select “Add to Cart” on an item, then open Cart to review your selections.': ['ホームページでカテゴリを選び、商品で「カートに追加」を選択してから、カートを開いて内容を確認してください。', '在首頁選擇分類，按商品上的「加入購物車」，再開啟購物車檢視所選商品。', 'Pumili ng kategorya sa home page, pindutin ang “Idagdag sa Cart” sa item, at buksan ang Cart para suriin ang pinili.', 'Chọn danh mục trên trang chủ, nhấn “Thêm vào giỏ hàng” ở sản phẩm, rồi mở giỏ để xem lựa chọn.', 'Wähle auf der Startseite eine Kategorie, klicke beim Artikel auf „In den Warenkorb“ und öffne den Warenkorb zur Prüfung.'],
    'Why did my cart become empty?': ['カートが空になったのはなぜですか？', '為什麼購物車變空了？', 'Bakit naging walang laman ang cart ko?', 'Tại sao giỏ hàng của tôi bị trống?', 'Warum ist mein Warenkorb leer?'],
    "Your cart is saved in this browser for your current ShopNest account, so it remains available after you refresh or return from another page. Clearing this browser's storage will remove it.": ['カートは現在のShopNestアカウント用にこのブラウザーへ保存されるため、更新後や別ページから戻った後も利用できます。このブラウザーの保存データを消去すると削除されます。', '購物車會儲存在此瀏覽器的目前 ShopNest 帳戶中，因此重新整理或從其他頁面返回後仍可使用。清除瀏覽器儲存資料會將其移除。', 'Naka-save ang cart sa browser na ito para sa kasalukuyang ShopNest account, kaya mananatili ito pagkatapos mag-refresh o bumalik mula sa ibang page. Mabubura ito kapag nilinis ang storage ng browser.', 'Giỏ hàng được lưu trong trình duyệt này cho tài khoản ShopNest hiện tại, nên vẫn còn sau khi tải lại hoặc quay lại từ trang khác. Xóa dữ liệu trình duyệt sẽ xóa giỏ hàng.', 'Dein Warenkorb wird für dein aktuelles ShopNest-Konto in diesem Browser gespeichert und bleibt nach dem Aktualisieren oder Zurückkehren von einer anderen Seite erhalten. Beim Löschen des Browserspeichers geht er verloren.'],
    'Does checkout charge my card?': ['チェックアウトでカードに請求されますか？', '結帳會向我的卡片收費嗎？', 'Sisingilin ba ang card ko sa checkout?', 'Thanh toán có tính phí vào thẻ của tôi không?', 'Wird meine Karte beim Bezahlen belastet?'],
    'No. Checkout is a demonstration only. It displays a confirmation but does not collect payment or place a real order.': ['いいえ。チェックアウトはデモのみです。確認画面を表示しますが、支払いを受け取ったり実際の注文を行ったりしません。', '不會。結帳僅供示範，會顯示確認訊息，但不會收取款項或建立實際訂單。', 'Hindi. Demonstration lang ang checkout. Nagpapakita ito ng kumpirmasyon pero hindi kumokolekta ng bayad o naglalagay ng totoong order.', 'Không. Thanh toán chỉ là mô phỏng. Bản demo hiển thị xác nhận nhưng không thu tiền hay tạo đơn hàng thật.', 'Nein. Der Bezahlvorgang ist nur eine Demo. Er zeigt eine Bestätigung, nimmt aber keine Zahlung entgegen und gibt keine echte Bestellung auf.'],
    'How can I find a particular product?': ['特定の商品を見つけるには？', '如何尋找特定商品？', 'Paano maghanap ng partikular na produkto?', 'Làm cách nào để tìm một sản phẩm cụ thể?', 'Wie finde ich ein bestimmtes Produkt?'],
    'Use the category buttons or the grocery search on the home page. Search checks product names and category names.': ['ホームページのカテゴリボタンまたは食料品検索を使用してください。商品名とカテゴリ名を検索します。', '使用首頁的分類按鈕或雜貨搜尋。搜尋會比對商品名稱與分類名稱。', 'Gamitin ang mga category button o grocery search sa home page. Hinahanap nito ang pangalan ng produkto at kategorya.', 'Dùng nút danh mục hoặc tìm kiếm hàng hóa trên trang chủ. Tìm kiếm theo tên sản phẩm và danh mục.', 'Verwende die Kategorietasten oder die Lebensmittelsuche auf der Startseite. Gesucht wird nach Produkt- und Kategorienamen.'],
    'Are the prices and product details real?': ['価格や商品詳細は実際のものですか？', '價格和商品詳情是真的嗎？', 'Totoo ba ang mga presyo at detalye ng produkto?', 'Giá và thông tin sản phẩm có thật không?', 'Sind Preise und Produktdetails echt?'],
    'The catalog and prices are sample data for the ShopNest demo. They are not live inventory or current store prices.': ['商品カタログと価格はShopNestデモ用のサンプルデータです。実在庫や現在の店舗価格ではありません。', '商品目錄與價格是 ShopNest 示範資料，並非即時庫存或商店目前價格。', 'Sample data lang ang catalog at presyo para sa ShopNest demo. Hindi ito live inventory o kasalukuyang presyo ng tindahan.', 'Danh mục và giá chỉ là dữ liệu mẫu cho bản demo ShopNest, không phải tồn kho trực tiếp hay giá hiện tại.', 'Katalog und Preise sind Beispieldaten für die ShopNest-Demo, keine Live-Bestände oder aktuellen Ladenpreise.'],
    'Can I request a product that is not listed?': ['掲載されていない商品をリクエストできますか？', '可以要求新增未列出的商品嗎？', 'Maaari ba akong humiling ng produktong wala sa listahan?', 'Tôi có thể yêu cầu sản phẩm chưa được niêm yết không?', 'Kann ich ein nicht aufgeführtes Produkt anfragen?'],
    'The demo catalog is fixed, so it cannot accept product requests yet. You can browse the available sample items by category.': ['デモの商品カタログは固定されているため、現時点では商品リクエストを受け付けていません。カテゴリ別にサンプル商品を閲覧できます。', '示範商品目錄固定，因此目前無法接受商品需求。您可以依分類瀏覽可用的範例商品。', 'Nakatakda ang catalog ng demo kaya hindi pa ito tumatanggap ng request ng produkto. Maaari mong tingnan ang mga sample item ayon sa kategorya.', 'Danh mục bản demo cố định nên chưa thể nhận yêu cầu sản phẩm. Bạn có thể xem các mặt hàng mẫu theo danh mục.', 'Der Demo-Katalog ist festgelegt und kann derzeit keine Produktwünsche annehmen. Du kannst die verfügbaren Beispielartikel nach Kategorie durchsuchen.'],
    'How do I update my password?': ['パスワードを更新するには？', '如何更新密碼？', 'Paano ko ia-update ang password ko?', 'Làm cách nào để cập nhật mật khẩu?', 'Wie aktualisiere ich mein Passwort?'],
    'Open your profile, choose Password, enter and confirm a password, then select Confirm. This demo does not use a secure, live account service, so do not enter a real or reused password.': ['プロフィールを開き、「パスワード」を選択して新しいパスワードを入力・確認し、「確認」を選択してください。このデモは安全な実アカウントサービスを使用していないため、実際に使用しているパスワードや使い回しのパスワードは入力しないでください。', '開啟個人資料，選擇「密碼」，輸入並確認密碼後選取「確認」。此示範未使用安全的即時帳戶服務，請勿輸入真實或重複使用的密碼。', 'Buksan ang profile, piliin ang Password, ilagay at kumpirmahin ang password, at piliin ang Confirm. Hindi gumagamit ng secure na live account service ang demo na ito, kaya huwag maglagay ng totoong password o password na ginagamit mo sa iba.', 'Mở hồ sơ, chọn Mật khẩu, nhập và xác nhận mật khẩu rồi chọn Xác nhận. Bản demo không dùng dịch vụ tài khoản trực tiếp an toàn, vì vậy đừng nhập mật khẩu thật hoặc mật khẩu đã dùng nơi khác.', 'Öffne dein Profil, wähle „Passwort“, gib ein Passwort ein und bestätige es. Diese Demo verwendet keinen sicheren Live-Kontodienst. Gib daher kein echtes oder wiederverwendetes Passwort ein.'],
    'Can I recover a forgotten password?': ['忘れたパスワードを復旧できますか？', '可以找回忘記的密碼嗎？', 'Maaari ko bang mabawi ang nakalimutang password?', 'Tôi có thể khôi phục mật khẩu đã quên không?', 'Kann ich ein vergessenes Passwort wiederherstellen?'],
    'Ask a ShopNest administrator to verify your identity and issue a one-time recovery code. No email is sent. The reset changes only this browser’s demo account, and the code expires after 15 minutes. Never use a real or reused password in this demo.': ['ShopNest管理者に本人確認を依頼し、1回限りの復旧コードを発行してもらってください。メールは送信されません。リセットはこのブラウザーのデモアカウントのみを変更し、コードは15分で期限切れになります。このデモでは実際に使用しているパスワードや使い回しのパスワードを使用しないでください。', '請聯絡 ShopNest 管理員驗證身分並取得一次性復原碼。系統不會寄送電子郵件。重設只會變更此瀏覽器中的示範帳戶，代碼會在 15 分鐘後失效。請勿在此示範中使用真實或重複使用的密碼。', 'Hilingin sa ShopNest administrator na beripikahin ang iyong pagkakakilanlan at magbigay ng one-time recovery code. Walang email na ipapadala. Ang pag-reset ay para lang sa demo account sa browser na ito at mag-e-expire ang code pagkalipas ng 15 minuto. Huwag gumamit ng totoong password o password na ginagamit mo sa iba.', 'Nhờ quản trị viên ShopNest xác minh danh tính và cấp mã khôi phục dùng một lần. Không gửi email. Việc đặt lại chỉ thay đổi tài khoản demo trong trình duyệt này; mã hết hạn sau 15 phút. Không dùng mật khẩu thật hoặc mật khẩu đã dùng ở nơi khác trong bản demo này.', 'Bitte einen ShopNest-Administrator um Identitätsprüfung und einen einmaligen Wiederherstellungscode. Es wird keine E-Mail gesendet. Das Zurücksetzen ändert nur das Demo-Konto in diesem Browser; der Code läuft nach 15 Minuten ab. Verwende in dieser Demo kein echtes oder wiederverwendetes Passwort.'],
    'How do I sign out?': ['ログアウトするには？', '如何登出？', 'Paano mag-sign out?', 'Làm cách nào để đăng xuất?', 'Wie melde ich mich ab?'],
    'Choose Log out in your profile menu. This clears the demo’s current-user session from this browser.': ['プロフィールメニューから「ログアウト」を選択してください。この操作で、このブラウザーのデモユーザーセッションが消去されます。', '在個人資料選單選擇「登出」，即可清除此瀏覽器中的示範使用者工作階段。', 'Piliin ang Log out sa profile menu. Iki-clear nito ang kasalukuyang user session ng demo sa browser na ito.', 'Chọn Đăng xuất trong menu hồ sơ. Thao tác này xóa phiên người dùng demo khỏi trình duyệt.', 'Wähle im Profilmenü „Abmelden“. Dadurch wird die aktuelle Demo-Benutzersitzung aus diesem Browser gelöscht.'],
    'Where can I track my order?': ['注文はどこで追跡できますか？', '可以在哪裡追蹤訂單？', 'Saan ko masusubaybayan ang order ko?', 'Tôi có thể theo dõi đơn hàng ở đâu?', 'Wo kann ich meine Bestellung verfolgen?'],
    'Checkout saves your orders in this browser. Choose My Orders in the navigation bar to view your order history, or Track Order in your profile to check the latest saved status. Live courier location and delivery updates are not available.': ['チェックアウトすると注文がこのブラウザーに保存されます。ナビゲーションバーの「注文履歴」で履歴を表示するか、プロフィールの「注文を追跡」で最新の保存状況を確認してください。配送業者の現在地や配送状況の更新は利用できません。', '結帳會將訂單儲存在此瀏覽器。選擇導覽列中的「我的訂單」查看紀錄，或在個人資料選擇「追蹤訂單」查看最新狀態。無法使用即時貨運位置與配送更新。', 'Sine-save ng checkout ang mga order sa browser na ito. Piliin ang Mga Order Ko sa navigation bar para makita ang history, o Subaybayan ang Order sa profile para tingnan ang pinakabagong status. Hindi available ang live courier location at delivery updates.', 'Đơn hàng được lưu trong trình duyệt khi thanh toán. Chọn Đơn hàng của tôi trên thanh điều hướng để xem lịch sử hoặc Theo dõi đơn hàng trong hồ sơ để xem trạng thái mới nhất. Không có vị trí người giao hàng hay cập nhật trực tiếp.', 'Beim Bezahlvorgang werden Bestellungen in diesem Browser gespeichert. Wähle „Meine Bestellungen“ in der Navigation oder „Bestellung verfolgen“ in deinem Profil. Live-Standort und Lieferupdates sind nicht verfügbar.'],
    'Can I arrange delivery, pickup, or a return?': ['配送、受け取り、返品を手配できますか？', '可以安排配送、自取或退貨嗎？', 'Maaari ba akong mag-ayos ng delivery, pickup, o return?', 'Tôi có thể sắp xếp giao hàng, nhận hàng hoặc trả hàng không?', 'Kann ich Lieferung, Abholung oder Rückgabe vereinbaren?'],
    'Not in this demo. It does not create real orders, arrange delivery or pickup, or process returns and refunds.': ['このデモではできません。実際の注文、配送や受け取りの手配、返品・返金処理は行いません。', '此示範無法提供。它不會建立真實訂單、安排配送或自取，也不會處理退貨或退款。', 'Hindi sa demo na ito. Hindi ito gumagawa ng totoong order, nag-aayos ng delivery o pickup, o nagpoproseso ng return at refund.', 'Không có trong bản demo. Bản demo không tạo đơn hàng thật, sắp xếp giao/nhận hàng hay xử lý trả hàng và hoàn tiền.', 'Nicht in dieser Demo. Sie erstellt keine echten Bestellungen, organisiert keine Lieferung oder Abholung und bearbeitet keine Rückgaben oder Erstattungen.'],
    'How do I contact ShopNest support?': ['ShopNestサポートへの連絡方法は？', '如何聯絡 ShopNest 支援？', 'Paano ko kokontakin ang suporta ng ShopNest?', 'Làm cách nào để liên hệ bộ phận hỗ trợ ShopNest?', 'Wie kontaktiere ich den ShopNest-Support?'],
    'This demo does not have a live support team or configured contact channel. Use the guides on this page for information about the available features.': ['このデモには実際のサポートチームや設定済みの連絡窓口はありません。利用可能な機能については、このページのガイドをご覧ください。', '此示範沒有即時支援團隊或設定好的聯絡管道。請參閱本頁指南了解可用功能。', 'Walang live support team o naka-configure na contact channel ang demo. Gamitin ang mga gabay sa page na ito para sa impormasyon tungkol sa mga feature.', 'Bản demo không có đội ngũ hỗ trợ trực tiếp hay kênh liên hệ. Hãy xem hướng dẫn trên trang này để biết các tính năng hiện có.', 'Diese Demo hat kein Live-Supportteam und keinen eingerichteten Kontaktkanal. Informationen zu verfügbaren Funktionen findest du in den Anleitungen auf dieser Seite.'],
    'Back to ShopNest': ['ShopNestに戻る', '返回 ShopNest', 'Bumalik sa ShopNest', 'Quay lại ShopNest', 'Zurück zu ShopNest'],
    'ShopNest Help Center': ['ShopNestヘルプセンター', 'ShopNest 說明中心', 'ShopNest Help Center', 'Trung tâm trợ giúp ShopNest', 'ShopNest Hilfe-Center'],
    'LOGIN': ['ログイン', '登入', 'MAG-LOGIN', 'ĐĂNG NHẬP', 'ANMELDEN'],
    'SIGNUP': ['新規登録', '註冊', 'MAG-SIGN UP', 'ĐĂNG KÝ', 'REGISTRIEREN'],
    'Enter your username or email': ['ユーザー名またはメールアドレスを入力', '輸入使用者名稱或電子郵件', 'Ilagay ang username o email', 'Nhập tên người dùng hoặc email', 'Benutzername oder E-Mail eingeben'],
    'Enter your password': ['パスワードを入力', '輸入密碼', 'Ilagay ang password', 'Nhập mật khẩu', 'Passwort eingeben'],
    'Forgot Password?': ['パスワードをお忘れですか？', '忘記密碼？', 'Nakalimutan ang password?', 'Quên mật khẩu?', 'Passwort vergessen?'],
    'Don’t have an account?': ['アカウントをお持ちでない場合', '還沒有帳戶嗎？', 'Wala ka pang account?', 'Bạn chưa có tài khoản?', 'Noch kein Konto?'],
    'Sign in.': ['登録する', '註冊', 'Mag-sign up.', 'Đăng ký.', 'Registrieren.'],
    'Already have an account?': ['すでにアカウントをお持ちですか？', '已經有帳戶了嗎？', 'May account ka na ba?', 'Bạn đã có tài khoản?', 'Hast du bereits ein Konto?'],
    'Login.': ['ログイン', '登入', 'Mag-login.', 'Đăng nhập.', 'Anmelden.'],
    'Create your username': ['ユーザー名を作成', '建立使用者名稱', 'Gumawa ng username', 'Tạo tên người dùng', 'Benutzernamen erstellen'],
    'Enter your email': ['メールアドレスを入力', '輸入電子郵件', 'Ilagay ang email', 'Nhập email', 'E-Mail eingeben'],
    'Create your password': ['パスワードを作成', '建立密碼', 'Gumawa ng password', 'Tạo mật khẩu', 'Passwort erstellen'],
    'Confirm your password': ['パスワードを確認', '確認密碼', 'Kumpirmahin ang password', 'Xác nhận mật khẩu', 'Passwort bestätigen'],
    'Please enter your username or email above to reset your password.': ['パスワードをリセットするには、上にユーザー名またはメールアドレスを入力してください。', '請先在上方輸入使用者名稱或電子郵件以重設密碼。', 'Ilagay muna sa itaas ang username o email para i-reset ang password.', 'Vui lòng nhập tên người dùng hoặc email ở trên để đặt lại mật khẩu.', 'Gib oben deinen Benutzernamen oder deine E-Mail-Adresse ein, um das Passwort zurückzusetzen.'],
    'Please enter your username or email.': ['ユーザー名またはメールアドレスを入力してください。', '請輸入使用者名稱或電子郵件。', 'Ilagay ang username o email.', 'Vui lòng nhập tên người dùng hoặc email.', 'Bitte gib deinen Benutzernamen oder deine E-Mail-Adresse ein.'],
    'Please enter your password.': ['パスワードを入力してください。', '請輸入密碼。', 'Ilagay ang password.', 'Vui lòng nhập mật khẩu.', 'Bitte gib dein Passwort ein.'],
    'Please enter a username with no more than 30 characters.': ['ユーザー名は30文字以内で入力してください。', '請輸入不超過 30 個字元的使用者名稱。', 'Maglagay ng username na hindi lalampas sa 30 character.', 'Vui lòng nhập tên người dùng không quá 30 ký tự.', 'Bitte gib einen Benutzernamen mit höchstens 30 Zeichen ein.'],
    'Please enter a valid email address.': ['有効なメールアドレスを入力してください。', '請輸入有效的電子郵件地址。', 'Maglagay ng wastong email address.', 'Vui lòng nhập địa chỉ email hợp lệ.', 'Bitte gib eine gültige E-Mail-Adresse ein.'],
    'Password must be at least 6 characters long.': ['パスワードは6文字以上で入力してください。', '密碼長度至少須為 6 個字元。', 'Dapat ay hindi bababa sa 6 na character ang password.', 'Mật khẩu phải có ít nhất 6 ký tự.', 'Das Passwort muss mindestens 6 Zeichen lang sein.'],
    'Passwords do not match. Please confirm your password.': ['パスワードが一致しません。もう一度確認してください。', '密碼不相符，請再次確認。', 'Hindi tugma ang mga password. Kumpirmahin muli.', 'Mật khẩu không khớp. Vui lòng xác nhận lại.', 'Die Passwörter stimmen nicht überein. Bitte bestätige dein Passwort.'],
    'Passwords do not match. Please check again.': ['パスワードが一致しません。もう一度確認してください。', '密碼不相符，請再次檢查。', 'Hindi tugma ang mga password. Suriin muli.', 'Mật khẩu không khớp. Vui lòng kiểm tra lại.', 'Die Passwörter stimmen nicht überein. Bitte überprüfe sie erneut.'],
    'Saved account data could not be read. Please try again.': ['保存されたアカウント情報を読み込めませんでした。もう一度お試しください。', '無法讀取已儲存的帳戶資料，請再試一次。', 'Hindi mabasa ang na-save na account data. Subukan muli.', 'Không thể đọc dữ liệu tài khoản đã lưu. Vui lòng thử lại.', 'Gespeicherte Kontodaten konnten nicht gelesen werden. Bitte versuche es erneut.'],
    'Saved account data is invalid. Please try again.': ['保存されたアカウント情報が無効です。もう一度お試しください。', '已儲存的帳戶資料無效，請再試一次。', 'Invalid ang na-save na account data. Subukan muli.', 'Dữ liệu tài khoản đã lưu không hợp lệ. Vui lòng thử lại.', 'Gespeicherte Kontodaten sind ungültig. Bitte versuche es erneut.'],
    'An account already exists for this username or email. Please log in instead.': ['このユーザー名またはメールアドレスのアカウントは既にあります。ログインしてください。', '此使用者名稱或電子郵件已有帳戶，請改為登入。', 'May account na gamit ang username o email na ito. Mag-log in na lang.', 'Đã có tài khoản với tên người dùng hoặc email này. Vui lòng đăng nhập.', 'Für diesen Benutzernamen oder diese E-Mail-Adresse gibt es bereits ein Konto. Bitte melde dich an.'],
    'Your account could not be saved in this browser. Check available storage and try again.': ['このブラウザーにアカウントを保存できませんでした。ストレージを確認して、もう一度お試しください。', '無法在此瀏覽器儲存帳戶，請檢查可用儲存空間後再試。', 'Hindi na-save ang account sa browser na ito. Tingnan ang storage at subukan muli.', 'Không thể lưu tài khoản trong trình duyệt này. Hãy kiểm tra bộ nhớ rồi thử lại.', 'Dein Konto konnte in diesem Browser nicht gespeichert werden. Prüfe den verfügbaren Speicher und versuche es erneut.'],
    'Account registered! Redirecting to Login page...': ['アカウントを登録しました。ログインページに移動します...', '帳戶已註冊！正在前往登入頁面...', 'Narehistro na ang account! Papunta na sa Login page...', 'Đã đăng ký tài khoản! Đang chuyển đến trang Đăng nhập...', 'Konto registriert! Weiterleitung zur Anmeldeseite...'],
    'No account was found for that username or email.': ['そのユーザー名またはメールアドレスのアカウントが見つかりません。', '找不到該使用者名稱或電子郵件的帳戶。', 'Walang nahanap na account para sa username o email na iyon.', 'Không tìm thấy tài khoản cho tên người dùng hoặc email đó.', 'Für diesen Benutzernamen oder diese E-Mail-Adresse wurde kein Konto gefunden.'],
    'No account was found for that username or email. Please sign up first.': ['そのユーザー名またはメールアドレスのアカウントが見つかりません。先に登録してください。', '找不到該使用者名稱或電子郵件的帳戶，請先註冊。', 'Walang nahanap na account para sa username o email na iyon. Mag-sign up muna.', 'Không tìm thấy tài khoản. Vui lòng đăng ký trước.', 'Für diesen Benutzernamen oder diese E-Mail-Adresse wurde kein Konto gefunden. Bitte registriere dich zuerst.'],
    'The username/email or password is incorrect.': ['ユーザー名、メールアドレス、またはパスワードが正しくありません。', '使用者名稱／電子郵件或密碼錯誤。', 'Mali ang username/email o password.', 'Tên người dùng/email hoặc mật khẩu không chính xác.', 'Benutzername/E-Mail oder Passwort ist falsch.'],
    'That username or email already has an account. Please log in instead.': ['このユーザー名またはメールアドレスは既に登録されています。ログインしてください。', '此使用者名稱或電子郵件已有帳戶，請改為登入。', 'May account na gamit ang username o email na iyon. Mag-log in na lang.', 'Tên người dùng hoặc email này đã có tài khoản. Vui lòng đăng nhập.', 'Für diesen Benutzernamen oder diese E-Mail-Adresse gibt es bereits ein Konto. Bitte melde dich an.'],
    'Account created successfully! Switching to Login...': ['アカウントを作成しました。ログインに切り替えます...', '帳戶建立成功！正在切換至登入...', 'Matagumpay na nagawa ang account! Lilipat sa Login...', 'Tạo tài khoản thành công! Đang chuyển sang Đăng nhập...', 'Konto erfolgreich erstellt! Wechsel zur Anmeldung...'],
    'Your password has been updated.': ['パスワードを更新しました。', '密碼已更新。', 'Na-update na ang password mo.', 'Mật khẩu của bạn đã được cập nhật.', 'Dein Passwort wurde aktualisiert.'],
    'Please enter your name.': ['名前を入力してください。', '請輸入姓名。', 'Ilagay ang iyong pangalan.', 'Vui lòng nhập tên.', 'Bitte gib deinen Namen ein.'],
    'Please enter your address.': ['住所を入力してください。', '請輸入地址。', 'Ilagay ang iyong address.', 'Vui lòng nhập địa chỉ.', 'Bitte gib deine Adresse ein.'],
    'Please enter your contact number.': ['連絡先電話番号を入力してください。', '請輸入聯絡電話。', 'Ilagay ang contact number.', 'Vui lòng nhập số liên hệ.', 'Bitte gib deine Telefonnummer ein.'],
    'Enter an age from 1 to 120, or leave it blank.': ['1～120の年齢を入力するか、空欄のままにしてください。', '請輸入 1 至 120 歲，或留空。', 'Maglagay ng edad mula 1 hanggang 120, o iwanang blangko.', 'Nhập tuổi từ 1 đến 120 hoặc để trống.', 'Gib ein Alter von 1 bis 120 ein oder lasse das Feld leer.'],
    'Your profile details have been saved.': ['プロフィール情報を保存しました。', '已儲存您的個人資料。', 'Na-save na ang mga detalye ng profile mo.', 'Đã lưu thông tin hồ sơ của bạn.', 'Deine Profildaten wurden gespeichert.'],
    'Choose an image file to use as your profile picture.': ['プロフィール写真に使用する画像ファイルを選択してください。', '請選擇要作為個人資料照片的圖片檔案。', 'Pumili ng image file para gamitin bilang profile picture.', 'Chọn tệp hình ảnh làm ảnh hồ sơ.', 'Wähle eine Bilddatei als Profilbild aus.'],
    'Choose an image smaller than 5 MB.': ['5 MB未満の画像を選択してください。', '請選擇小於 5 MB 的圖片。', 'Pumili ng larawang mas maliit sa 5 MB.', 'Chọn ảnh nhỏ hơn 5 MB.', 'Wähle ein Bild, das kleiner als 5 MB ist.'],
    'The selected image could not be read. Try another image.': ['選択した画像を読み込めませんでした。別の画像をお試しください。', '無法讀取所選圖片，請試試其他圖片。', 'Hindi mabasa ang piniling larawan. Subukan ang iba.', 'Không thể đọc ảnh đã chọn. Hãy thử ảnh khác.', 'Das ausgewählte Bild konnte nicht gelesen werden. Versuche ein anderes Bild.'],
    'This image could not be displayed. Try a different image format.': ['この画像を表示できませんでした。別の画像形式をお試しください。', '無法顯示此圖片，請嘗試其他圖片格式。', 'Hindi maipakita ang larawang ito. Sumubok ng ibang format.', 'Không thể hiển thị ảnh này. Hãy thử định dạng khác.', 'Dieses Bild kann nicht angezeigt werden. Versuche ein anderes Bildformat.'],
    'Your browser could not process this image.': ['ブラウザーでこの画像を処理できませんでした。', '瀏覽器無法處理此圖片。', 'Hindi maproseso ng browser ang larawang ito.', 'Trình duyệt không thể xử lý ảnh này.', 'Dein Browser konnte dieses Bild nicht verarbeiten.'],
    'Profile picture updated.': ['プロフィール写真を更新しました。', '已更新個人資料照片。', 'Na-update ang profile picture.', 'Đã cập nhật ảnh hồ sơ.', 'Profilbild aktualisiert.'],
    'Profile picture removed.': ['プロフィール写真を削除しました。', '已移除個人資料照片。', 'Inalis ang profile picture.', 'Đã xóa ảnh hồ sơ.', 'Profilbild entfernt.'],
    'ShopNest Logo': ['ShopNestロゴ', 'ShopNest 標誌', 'Logo ng ShopNest', 'Logo ShopNest', 'ShopNest-Logo'],
    'ShopNest Home': ['ShopNestホーム', 'ShopNest 首頁', 'ShopNest Home', 'Trang chủ ShopNest', 'ShopNest-Startseite'],
    'ShopNest groceries': ['ShopNestの食料品', 'ShopNest 雜貨', 'Mga grocery ng ShopNest', 'Hàng tạp hóa ShopNest', 'ShopNest-Lebensmittel'],
    'Personal': ['個人', '個人', 'Personal', 'Cá nhân', 'Persönliche'],
    'information': ['情報', '資訊', 'impormasyon', 'thông tin', 'Informationen'],
    'Language': ['言語', '語言', 'Wika', 'Ngôn ngữ', 'Sprache'],
    'identification': ['設定', '設定', 'pagkilala', 'nhận dạng', 'auswahl'],
    'All Fresh Groceries': ['すべての新鮮な食料品', '所有新鮮雜貨', 'Lahat ng sariwang grocery', 'Tất cả hàng tươi ngon', 'Alle frischen Lebensmittel'],
    'No matching groceries found.': ['一致する商品が見つかりません。', '找不到符合的雜貨。', 'Walang nahanap na tugmang grocery.', 'Không tìm thấy hàng hóa phù hợp.', 'Keine passenden Lebensmittel gefunden.'],
    '+ Add': ['＋追加', '＋加入', '＋ Idagdag', '＋ Thêm', '＋ Hinzufügen'],
    'In Stock': ['在庫あり', '有庫存', 'May stock', 'Còn hàng', 'Auf Lager'],
    'Limit reached': ['上限に達しました', '已達上限', 'Naabot na ang limit', 'Đã đạt giới hạn', 'Limit erreicht'],
    'Added ✓': ['追加しました ✓', '已加入 ✓', 'Naidagdag ✓', 'Đã thêm ✓', 'Hinzugefügt ✓'],
    'Added to Cart ✓': ['カートに追加しました ✓', '已加入購物車 ✓', 'Naidagdag sa Cart ✓', 'Đã thêm vào giỏ ✓', 'In den Warenkorb gelegt ✓'],
    'Maximum quantity in cart': ['カート内の数量上限です', '已達購物車數量上限', 'Naabot na ang maximum na dami sa cart', 'Đã đạt số lượng tối đa trong giỏ', 'Maximale Warenkorbmenge erreicht'],
    'Your cart is empty. Add some fresh groceries to get started.': ['カートは空です。新鮮な商品を追加して始めましょう。', '購物車是空的。加入新鮮雜貨即可開始。', 'Walang laman ang cart. Magdagdag ng sariwang grocery para magsimula.', 'Giỏ hàng đang trống. Hãy thêm thực phẩm tươi để bắt đầu.', 'Dein Warenkorb ist leer. Lege frische Lebensmittel hinein, um loszulegen.'],
    'Your cart is empty. Add items before placing an order.': ['カートは空です。注文する前に商品を追加してください。', '購物車是空的，請先加入商品再下訂單。', 'Walang laman ang cart. Magdagdag ng item bago mag-order.', 'Giỏ hàng trống. Hãy thêm sản phẩm trước khi đặt hàng.', 'Dein Warenkorb ist leer. Füge Artikel hinzu, bevor du bestellst.'],
    'Enter your name and delivery address to continue.': ['続行するには名前と配送先住所を入力してください。', '請輸入姓名與配送地址以繼續。', 'Ilagay ang pangalan at delivery address para magpatuloy.', 'Nhập tên và địa chỉ giao hàng để tiếp tục.', 'Gib deinen Namen und deine Lieferadresse ein, um fortzufahren.'],
    'Choose an available payment method to continue.': ['続行するには利用可能な支払い方法を選択してください。', '請選擇可用的付款方式以繼續。', 'Pumili ng available na paraan ng pagbabayad para magpatuloy.', 'Chọn phương thức thanh toán khả dụng để tiếp tục.', 'Wähle eine verfügbare Zahlungsmethode, um fortzufahren.'],
    'Your order could not be saved in this browser. Your cart is unchanged; check browser storage and try again.': ['このブラウザーに注文を保存できませんでした。カートは変更されていません。ブラウザーのストレージを確認して、もう一度お試しください。', '無法在此瀏覽器儲存訂單。購物車未變更；請檢查瀏覽器儲存空間後再試。', 'Hindi na-save ang order sa browser na ito. Hindi nagbago ang cart; tingnan ang browser storage at subukan muli.', 'Không thể lưu đơn hàng trong trình duyệt này. Giỏ hàng không thay đổi; hãy kiểm tra bộ nhớ rồi thử lại.', 'Die Bestellung konnte in diesem Browser nicht gespeichert werden. Dein Warenkorb ist unverändert. Prüfe den Browserspeicher und versuche es erneut.'],
    'No delivery address saved.': ['配送先住所は保存されていません。', '沒有已儲存的配送地址。', 'Walang naka-save na delivery address.', 'Chưa lưu địa chỉ giao hàng.', 'Keine Lieferadresse gespeichert.'],
    'Payment method unavailable': ['支払い方法を利用できません', '付款方式無法使用', 'Hindi available ang paraan ng pagbabayad', 'Phương thức thanh toán không khả dụng', 'Zahlungsmethode nicht verfügbar'],
    'Payment method: Cash on delivery': ['支払い方法：代金引換', '付款方式：貨到付款', 'Paraan ng pagbabayad: Cash on delivery', 'Phương thức thanh toán: Khi nhận hàng', 'Zahlungsmethode: Nachnahme'],
    'Payment: Cash on delivery': ['支払い：代金引換', '付款：貨到付款', 'Bayad: Cash on delivery', 'Thanh toán: Khi nhận hàng', 'Zahlung: Nachnahme'],
    'ORDER NUMBER': ['注文番号', '訂單編號', 'ORDER NUMBER', 'MÃ ĐƠN HÀNG', 'BESTELLNUMMER'],
    'Orders unavailable': ['注文を表示できません', '無法使用訂單', 'Hindi available ang mga order', 'Không thể xem đơn hàng', 'Bestellungen nicht verfügbar'],
    'Saved order data could not be read in this browser.': ['このブラウザーで保存された注文データを読み込めませんでした。', '無法讀取此瀏覽器中已儲存的訂單資料。', 'Hindi mabasa ang na-save na order data sa browser na ito.', 'Không thể đọc dữ liệu đơn hàng đã lưu trong trình duyệt này.', 'Gespeicherte Bestelldaten konnten in diesem Browser nicht gelesen werden.'],
    'Saved order data is invalid. Please check your browser storage.': ['保存された注文データが無効です。ブラウザーのストレージを確認してください。', '已儲存的訂單資料無效，請檢查瀏覽器儲存空間。', 'Invalid ang na-save na order data. Tingnan ang browser storage.', 'Dữ liệu đơn hàng đã lưu không hợp lệ. Hãy kiểm tra bộ nhớ trình duyệt.', 'Gespeicherte Bestelldaten sind ungültig. Prüfe den Browserspeicher.'],
    'Saved order data is incomplete. Please check your browser storage.': ['保存された注文データが不完全です。ブラウザーのストレージを確認してください。', '已儲存的訂單資料不完整，請檢查瀏覽器儲存空間。', 'Hindi kumpleto ang na-save na order data. Tingnan ang browser storage.', 'Dữ liệu đơn hàng đã lưu chưa đầy đủ. Hãy kiểm tra bộ nhớ trình duyệt.', 'Gespeicherte Bestelldaten sind unvollständig. Prüfe den Browserspeicher.'],
    'That order is no longer available. Your order history has been refreshed.': ['その注文は利用できなくなりました。注文履歴を更新しました。', '該訂單已無法使用，已重新整理訂單紀錄。', 'Hindi na available ang order na iyon. Na-refresh ang history ng order mo.', 'Đơn hàng đó không còn khả dụng. Lịch sử đơn hàng đã được làm mới.', 'Diese Bestellung ist nicht mehr verfügbar. Dein Bestellverlauf wurde aktualisiert.'],
    'This order could not be removed. Check browser storage and try again.': ['注文を削除できませんでした。ブラウザーのストレージを確認して、もう一度お試しください。', '無法移除此訂單，請檢查瀏覽器儲存空間後再試。', 'Hindi maalis ang order na ito. Tingnan ang browser storage at subukan muli.', 'Không thể xóa đơn hàng này. Hãy kiểm tra bộ nhớ trình duyệt rồi thử lại.', 'Diese Bestellung konnte nicht entfernt werden. Prüfe den Browserspeicher und versuche es erneut.'],
    'The saved order has an unsupported status. Order items and payment information are still available.': ['保存された注文のステータスはサポートされていません。商品と支払い情報は引き続き確認できます。', '已儲存訂單的狀態不受支援，但仍可查看商品與付款資訊。', 'Hindi suportado ang status ng na-save na order. Available pa rin ang mga item at impormasyon sa bayad.', 'Trạng thái đơn hàng đã lưu không được hỗ trợ. Bạn vẫn có thể xem sản phẩm và thông tin thanh toán.', 'Der Status der gespeicherten Bestellung wird nicht unterstützt. Artikel und Zahlungsinformationen sind weiterhin verfügbar.'],
    'Order status unavailable': ['注文状況を利用できません', '訂單狀態無法使用', 'Hindi available ang status ng order', 'Trạng thái đơn hàng không khả dụng', 'Bestellstatus nicht verfügbar'],
    'Order details unavailable': ['注文詳細を表示できません', '無法使用訂單詳情', 'Hindi available ang mga detalye ng order', 'Không thể xem chi tiết đơn hàng', 'Bestelldetails nicht verfügbar'],
    'No orders to track yet': ['追跡できる注文はありません', '目前沒有可追蹤的訂單', 'Wala pang order na masusubaybayan', 'Chưa có đơn hàng để theo dõi', 'Noch keine Bestellung zum Verfolgen'],
    'Once you check out, your order and its latest status will appear here.': ['チェックアウトすると、注文と最新状況がここに表示されます。', '完成結帳後，訂單與最新狀態會顯示於此。', 'Pagkatapos mag-checkout, lalabas dito ang order at pinakabagong status nito.', 'Sau khi thanh toán, đơn hàng và trạng thái mới nhất sẽ xuất hiện tại đây.', 'Nach dem Bezahlen erscheinen deine Bestellung und ihr aktueller Status hier.'],
    'Saved profile data is invalid. You can replace it by saving your profile.': ['保存されたプロフィール情報が無効です。プロフィールを保存して置き換えてください。', '已儲存的個人資料無效，請儲存個人資料以取代。', 'Invalid ang na-save na profile data. Palitan ito sa pamamagitan ng pag-save ng profile.', 'Dữ liệu hồ sơ đã lưu không hợp lệ. Bạn có thể thay thế bằng cách lưu hồ sơ.', 'Gespeicherte Profildaten sind ungültig. Du kannst sie durch Speichern deines Profils ersetzen.'],
    'Saved profile data could not be read. You can replace it by saving your profile.': ['保存されたプロフィール情報を読み込めませんでした。プロフィールを保存して置き換えてください。', '無法讀取已儲存的個人資料，請儲存個人資料以取代。', 'Hindi mabasa ang na-save na profile data. Palitan ito sa pamamagitan ng pag-save ng profile.', 'Không thể đọc dữ liệu hồ sơ đã lưu. Bạn có thể thay thế bằng cách lưu hồ sơ.', 'Gespeicherte Profildaten konnten nicht gelesen werden. Du kannst sie durch Speichern deines Profils ersetzen.'],
    'Your profile could not be saved in this browser. Check available storage and try again.': ['このブラウザーにプロフィールを保存できませんでした。ストレージを確認して、もう一度お試しください。', '無法在此瀏覽器儲存個人資料，請檢查可用儲存空間後再試。', 'Hindi na-save ang profile sa browser na ito. Tingnan ang available na storage at subukan muli.', 'Không thể lưu hồ sơ trong trình duyệt này. Hãy kiểm tra bộ nhớ rồi thử lại.', 'Dein Profil konnte in diesem Browser nicht gespeichert werden. Prüfe den verfügbaren Speicher und versuche es erneut.'],
    'This image has no usable dimensions. Try a different image.': ['この画像には使用可能な寸法がありません。別の画像をお試しください。', '此圖片沒有可用尺寸，請嘗試其他圖片。', 'Walang magagamit na sukat ang larawang ito. Sumubok ng iba.', 'Ảnh này không có kích thước sử dụng được. Hãy thử ảnh khác.', 'Dieses Bild hat keine verwendbaren Abmessungen. Versuche ein anderes Bild.'],
    'The picture could not be saved in this browser. Try a smaller image.': ['このブラウザーに写真を保存できませんでした。より小さい画像をお試しください。', '無法在此瀏覽器儲存照片，請嘗試較小的圖片。', 'Hindi na-save ang larawan sa browser na ito. Subukan ang mas maliit na larawan.', 'Không thể lưu ảnh trong trình duyệt này. Hãy thử ảnh nhỏ hơn.', 'Das Bild konnte in diesem Browser nicht gespeichert werden. Versuche ein kleineres Bild.'],
    'The profile picture could not be removed from this browser.': ['このブラウザーからプロフィール写真を削除できませんでした。', '無法從此瀏覽器移除個人資料照片。', 'Hindi maalis ang profile picture sa browser na ito.', 'Không thể xóa ảnh hồ sơ khỏi trình duyệt này.', 'Das Profilbild konnte nicht aus diesem Browser entfernt werden.'],
    'Your account email could not be verified. Sign in again before changing your password.': ['アカウントのメールアドレスを確認できませんでした。パスワードを変更する前に、もう一度ログインしてください。', '無法驗證帳戶電子郵件，請重新登入後再變更密碼。', 'Hindi ma-verify ang email ng account. Mag-sign in muli bago palitan ang password.', 'Không thể xác minh email tài khoản. Hãy đăng nhập lại trước khi đổi mật khẩu.', 'Deine Konto-E-Mail konnte nicht bestätigt werden. Melde dich erneut an, bevor du dein Passwort änderst.'],
    'Enter your current password.': ['現在のパスワードを入力してください。', '請輸入目前密碼。', 'Ilagay ang kasalukuyang password.', 'Vui lòng nhập mật khẩu hiện tại.', 'Gib dein aktuelles Passwort ein.'],
    'Choose a new password that is different from your current password.': ['現在のパスワードとは異なる新しいパスワードを選んでください。', '請選擇與目前密碼不同的新密碼。', 'Pumili ng bagong password na iba sa kasalukuyan.', 'Hãy chọn mật khẩu mới khác với mật khẩu hiện tại.', 'Wähle ein neues Passwort, das sich vom aktuellen unterscheidet.'],
    'Passwords do not match.': ['パスワードが一致しません。', '密碼不相符。', 'Hindi tugma ang mga password.', 'Mật khẩu không khớp.', 'Die Passwörter stimmen nicht überein.'],
    'Saved account data could not be read. Your password was not changed.': ['保存されたアカウント情報を読み込めませんでした。パスワードは変更されていません。', '無法讀取已儲存的帳戶資料，密碼未變更。', 'Hindi mabasa ang account data. Hindi napalitan ang password.', 'Không thể đọc dữ liệu tài khoản. Mật khẩu chưa được thay đổi.', 'Gespeicherte Kontodaten konnten nicht gelesen werden. Dein Passwort wurde nicht geändert.'],
    'Saved account data is invalid. Your password was not changed.': ['保存されたアカウント情報が無効です。パスワードは変更されていません。', '已儲存的帳戶資料無效，密碼未變更。', 'Invalid ang account data. Hindi napalitan ang password.', 'Dữ liệu tài khoản không hợp lệ. Mật khẩu chưa được thay đổi.', 'Gespeicherte Kontodaten sind ungültig. Dein Passwort wurde nicht geändert.'],
    'This account has no saved password in this browser. Sign up on this device before changing it.': ['このブラウザーにはこのアカウントのパスワードが保存されていません。変更する前に、この端末で登録してください。', '此瀏覽器未儲存此帳戶的密碼，請先在此裝置註冊再變更。', 'Walang naka-save na password ng account na ito sa browser. Mag-sign up sa device na ito bago palitan.', 'Tài khoản này chưa có mật khẩu được lưu trong trình duyệt. Hãy đăng ký trên thiết bị này trước khi đổi.', 'Für dieses Konto ist in diesem Browser kein Passwort gespeichert. Registriere dich auf diesem Gerät, bevor du es änderst.'],
    'Your current password is incorrect.': ['現在のパスワードが正しくありません。', '目前密碼錯誤。', 'Mali ang kasalukuyang password.', 'Mật khẩu hiện tại không chính xác.', 'Dein aktuelles Passwort ist falsch.'],
    'Your password could not be saved in this browser. Check available storage and try again.': ['このブラウザーにパスワードを保存できませんでした。ストレージを確認して、もう一度お試しください。', '無法在此瀏覽器儲存密碼，請檢查可用儲存空間後再試。', 'Hindi na-save ang password sa browser na ito. Tingnan ang storage at subukan muli.', 'Không thể lưu mật khẩu trong trình duyệt này. Hãy kiểm tra bộ nhớ rồi thử lại.', 'Dein Passwort konnte in diesem Browser nicht gespeichert werden. Prüfe den verfügbaren Speicher und versuche es erneut.'],
    'Your password was updated in this browser, but the notification could not be submitted. You can still sign in with your new password.': ['このブラウザーのパスワードは更新されましたが、通知を送信できませんでした。新しいパスワードでログインできます。', '已更新此瀏覽器中的密碼，但無法送出通知。您仍可使用新密碼登入。', 'Na-update ang password sa browser na ito pero hindi naipadala ang abiso. Maaari ka pa ring mag-sign in gamit ang bagong password.', 'Mật khẩu đã được cập nhật trong trình duyệt nhưng không thể gửi thông báo. Bạn vẫn có thể đăng nhập bằng mật khẩu mới.', 'Dein Passwort wurde in diesem Browser aktualisiert, aber die Benachrichtigung konnte nicht gesendet werden. Du kannst dich weiterhin mit dem neuen Passwort anmelden.'],
    'Your saved language preference is invalid. Please choose another language.': ['保存された言語設定が無効です。別の言語を選択してください。', '已儲存的語言偏好設定無效，請選擇其他語言。', 'Invalid ang naka-save na kagustuhan sa wika. Pumili ng ibang wika.', 'Tùy chọn ngôn ngữ đã lưu không hợp lệ. Vui lòng chọn ngôn ngữ khác.', 'Die gespeicherte Spracheinstellung ist ungültig. Bitte wähle eine andere Sprache.'],
    'Your language preference could not be read from this browser.': ['このブラウザーから言語設定を読み込めませんでした。', '無法從此瀏覽器讀取語言偏好設定。', 'Hindi mabasa ang kagustuhan sa wika mula sa browser na ito.', 'Không thể đọc tùy chọn ngôn ngữ từ trình duyệt này.', 'Die Spracheinstellung konnte in diesem Browser nicht gelesen werden.'],
    'Saved account data could not be read. Please try again or create a new account.': ['保存されたアカウント情報を読み込めませんでした。もう一度お試しいただくか、新しいアカウントを作成してください。', '無法讀取已儲存的帳戶資料，請再試一次或建立新帳戶。', 'Hindi mabasa ang account data. Subukan muli o gumawa ng bagong account.', 'Không thể đọc dữ liệu tài khoản đã lưu. Vui lòng thử lại hoặc tạo tài khoản mới.', 'Gespeicherte Kontodaten konnten nicht gelesen werden. Bitte versuche es erneut oder erstelle ein neues Konto.'],
    'Saved account data is invalid. Please create your account again.': ['保存されたアカウント情報が無効です。アカウントを再作成してください。', '已儲存的帳戶資料無效，請重新建立帳戶。', 'Invalid ang na-save na account data. Gawin muli ang account.', 'Dữ liệu tài khoản đã lưu không hợp lệ. Vui lòng tạo lại tài khoản.', 'Gespeicherte Kontodaten sind ungültig. Bitte erstelle dein Konto erneut.'],
    'Your session could not be saved in this browser. Check storage settings and try again.': ['このブラウザーにセッションを保存できませんでした。ストレージ設定を確認して、もう一度お試しください。', '無法在此瀏覽器儲存工作階段，請檢查儲存空間設定後再試。', 'Hindi na-save ang session sa browser na ito. Tingnan ang storage settings at subukan muli.', 'Không thể lưu phiên trong trình duyệt này. Hãy kiểm tra cài đặt bộ nhớ rồi thử lại.', 'Deine Sitzung konnte in diesem Browser nicht gespeichert werden. Prüfe die Speichereinstellungen und versuche es erneut.'],
    'Your preferred language is English.': ['優先言語は英語です。', '您偏好的語言是英文。', 'Ang pinili mong wika ay Ingles.', 'Ngôn ngữ ưu tiên của bạn là tiếng Anh.', 'Deine bevorzugte Sprache ist Englisch.'],
    'Your preferred language is Japanese.': ['優先言語は日本語です。', '您偏好的語言是日文。', 'Ang pinili mong wika ay Hapones.', 'Ngôn ngữ ưu tiên của bạn là tiếng Nhật.', 'Deine bevorzugte Sprache ist Japanisch.'],
    'Your preferred language is Taiwanese.': ['優先言語は台湾華語です。', '您偏好的語言是台灣中文。', 'Ang pinili mong wika ay Taiwanese.', 'Ngôn ngữ ưu tiên của bạn là tiếng Hoa Đài Loan.', 'Deine bevorzugte Sprache ist Taiwanesisch.'],
    'Your preferred language is Filipino.': ['優先言語はフィリピン語です。', '您偏好的語言是菲律賓語。', 'Ang pinili mong wika ay Filipino.', 'Ngôn ngữ ưu tiên của bạn là Filipino.', 'Deine bevorzugte Sprache ist Filipino.'],
    'Your preferred language is Vietnamese.': ['優先言語はベトナム語です。', '您偏好的語言是越南語。', 'Ang pinili mong wika ay Vietnamese.', 'Ngôn ngữ ưu tiên của bạn là tiếng Việt.', 'Deine bevorzugte Sprache ist Vietnamesisch.'],
    'Your preferred language is German.': ['優先言語はドイツ語です。', '您偏好的語言是德文。', 'Ang pinili mong wika ay Aleman.', 'Ngôn ngữ ưu tiên của bạn là tiếng Đức.', 'Deine bevorzugte Sprache ist Deutsch.'],
    'SHOPNEST SUPPORT': ['SHOPNESTサポート', 'SHOPNEST 支援', 'SUPORTA NG SHOPNEST', 'HỖ TRỢ SHOPNEST', 'SHOPNEST-SUPPORT'],
  };

  const dynamicTranslations = [
    [/^Password reset instructions sent to (.+)\.$/, (email, index) => [
      `パスワードのリセット手順を ${email} に送信しました。`,
      `密碼重設說明已寄送至 ${email}。`,
      `Naipadala ang mga tagubilin sa pag-reset ng password sa ${email}.`,
      `Hướng dẫn đặt lại mật khẩu đã được gửi đến ${email}.`,
      `Anweisungen zum Zurücksetzen des Passworts wurden an ${email} gesendet.`,
    ][index]],
    [/^Placed (.+)$/, (date, index) => [
      `注文日 ${date}`,
      `下單時間 ${date}`,
      `Inilagay noong ${date}`,
      `Đặt lúc ${date}`,
      `Aufgegeben am ${date}`,
    ][index]],
    [/^Order total: ₱ (.+)$/, (amount, index) => [
      `注文合計：₱ ${amount}`,
      `訂單總額：₱ ${amount}`,
      `Kabuuan ng order: ₱ ${amount}`,
      `Tổng đơn hàng: ₱ ${amount}`,
      `Bestellsumme: ₱ ${amount}`,
    ][index]],
    [/^Total ₱ (.+)$/, (amount, index) => [
      `合計 ₱ ${amount}`,
      `總計 ₱ ${amount}`,
      `Kabuuan ₱ ${amount}`,
      `Tổng cộng ₱ ${amount}`,
      `Gesamt ₱ ${amount}`,
    ][index]],
    [/^Password updated in this browser\. A notification was submitted to FormSubmit for (.+); delivery may require FormSubmit recipient verification\.$/, (email, index) => [
      `このブラウザーのパスワードを更新し、FormSubmitに ${email} 宛ての通知を送信しました。配信には受信者確認が必要な場合があります。`,
      `已更新此瀏覽器中的密碼，並透過 FormSubmit 寄送通知至 ${email}；寄送可能需要收件者驗證。`,
      `Na-update ang password sa browser na ito at ipinadala ang abiso sa FormSubmit para sa ${email}; maaaring kailanganin ang pag-verify ng tatanggap.`,
      `Mật khẩu đã được cập nhật trong trình duyệt và thông báo đã gửi qua FormSubmit đến ${email}; có thể cần xác minh người nhận.`,
      `Das Passwort wurde in diesem Browser aktualisiert und eine Benachrichtigung über FormSubmit an ${email} gesendet; für die Zustellung kann eine Empfängerbestätigung erforderlich sein.`,
    ][index]],
    [/^(\d+) answers? found\.$/, (count, index) => {
      const messages = [
        `${count} 件の回答が見つかりました。`,
        `找到 ${count} 個答案。`,
        `${count} sagot ang nahanap.`,
        `Tìm thấy ${count} câu trả lời.`,
        `${count} Antworten gefunden.`,
      ];
      return messages[index];
    }],
    [/^(\d+) item\(s\)$/, (count, index) => {
      const messages = [
        `${count} 点`,
        `${count} 件商品`,
        `${count} item`,
        `${count} sản phẩm`,
        `${count} Artikel`,
      ];
      return messages[index];
    }],
    [/^ORDER (.+)$/, (id, index) => [`注文 ${id}`, `訂單 ${id}`, `ORDER ${id}`, `ĐƠN HÀNG ${id}`, `BESTELLUNG ${id}`][index]],
    [/^Order (.+) was removed from your history\.$/, (id, index) => [
      `注文 ${id} を履歴から削除しました。`,
      `已從訂單記錄移除 ${id}。`,
      `Inalis ang order ${id} sa history mo.`,
      `Đã xóa đơn ${id} khỏi lịch sử.`,
      `Bestellung ${id} wurde aus deinem Verlauf entfernt.`,
    ][index]],
    [/^Remove order (.+) from history$/, (id, index) => [
      `注文 ${id} を履歴から削除`,
      `從紀錄移除訂單 ${id}`,
      `Alisin ang order ${id} sa history`,
      `Xóa đơn ${id} khỏi lịch sử`,
      `Bestellung ${id} aus dem Verlauf entfernen`,
    ][index]],
    [/^Remove order (.+) from your order history\? This does not cancel the order\.$/, (id, index) => [
      `注文 ${id} を履歴から削除しますか？注文自体はキャンセルされません。`,
      `要從訂單記錄移除 ${id} 嗎？此操作不會取消訂單。`,
      `Alisin ang order ${id} sa history? Hindi nito kakanselahin ang order.`,
      `Xóa đơn ${id} khỏi lịch sử? Thao tác này không hủy đơn hàng.`,
      `Bestellung ${id} aus dem Verlauf entfernen? Die Bestellung wird dadurch nicht storniert.`,
    ][index]],
    [/^View (.+) details$/, (name, index) => [
      `${name}の詳細を表示`,
      `查看 ${name} 詳情`,
      `Tingnan ang detalye ng ${name}`,
      `Xem chi tiết ${name}`,
      `Details zu ${name} anzeigen`,
    ][index]],
    [/^Add (.+) to cart$/, (name, index) => [
      `${name}をカートに追加`,
      `將 ${name} 加入購物車`,
      `Idagdag ang ${name} sa cart`,
      `Thêm ${name} vào giỏ hàng`,
      `${name} in den Warenkorb`,
    ][index]],
    [/^(.+) added to your cart\.$/, (name, index) => [
      `${name}をカートに追加しました。`,
      `已將 ${name} 加入購物車。`,
      `Naidagdag ang ${name} sa iyong cart.`,
      `Đã thêm ${name} vào giỏ hàng.`,
      `${name} wurde in den Warenkorb gelegt.`,
    ][index]],
    [/^Quantity for (.+)$/, (name, index) => [
      `${name}の数量`,
      `${name} 的數量`,
      `Dami ng ${name}`,
      `Số lượng ${name}`,
      `Menge für ${name}`,
    ][index]],
    [/^Decrease (.+) quantity$/, (name, index) => [
      `${name}の数量を減らす`,
      `減少 ${name} 的數量`,
      `Bawasan ang dami ng ${name}`,
      `Giảm số lượng ${name}`,
      `Menge von ${name} verringern`,
    ][index]],
    [/^Increase (.+) quantity$/, (name, index) => [
      `${name}の数量を増やす`,
      `增加 ${name} 的數量`,
      `Dagdagan ang dami ng ${name}`,
      `Tăng số lượng ${name}`,
      `Menge von ${name} erhöhen`,
    ][index]],
    [/^Remove (.+) from cart$/, (name, index) => [
      `${name}をカートから削除`,
      `從購物車移除 ${name}`,
      `Alisin ang ${name} sa cart`,
      `Xóa ${name} khỏi giỏ hàng`,
      `${name} aus dem Warenkorb entfernen`,
    ][index]],
  ];

  const originalText = new WeakMap();
  const translatedText = new WeakMap();
  const originalAttributes = new WeakMap();
  const translatedAttributes = new WeakMap();

  function getCurrentUserEmail() {
    try {
      const user = JSON.parse(localStorage.getItem('shopnest_current_user') || 'null');
      return user && typeof user.email === 'string' ? user.email.trim().toLowerCase() : '';
    } catch (error) {
      console.error('Unable to read the ShopNest language preference account.', error);
      return '';
    }
  }

  function getSavedLanguage() {
    try {
      const email = getCurrentUserEmail();
      if (email) {
        const accountLanguage = localStorage.getItem(`shopnest_language_${encodeURIComponent(email)}`);
        return supportedLanguages.has(accountLanguage) ? accountLanguage : 'en';
      }
      const generalLanguage = localStorage.getItem('shopnest_language_preference');
      if (supportedLanguages.has(generalLanguage)) return generalLanguage;
    } catch (error) {
      console.error('Unable to read the ShopNest language preference.', error);
    }
    return 'en';
  }

  let currentLanguage = getSavedLanguage();

  function translate(source) {
    const index = languageIndexes.get(currentLanguage);
    if (index === undefined) return source;
    const exact = translations[source];
    if (exact) return exact[index];
    for (const [pattern, formatter] of dynamicTranslations) {
      const match = source.match(pattern);
      if (match) return formatter(...match.slice(1), index);
    }
    return source;
  }

  function translateTextNode(node) {
    const current = node.nodeValue;
    const lastTranslation = translatedText.get(node);
    const source = lastTranslation === current ? originalText.get(node) : current;
    if (source === undefined) return;
    originalText.set(node, source);
    const leading = source.match(/^\s*/)[0];
    const trailing = source.match(/\s*$/)[0];
    const trimmed = source.trim();
    const result = trimmed ? `${leading}${translate(trimmed)}${trailing}` : source;
    if (node.nodeValue !== result) node.nodeValue = result;
    translatedText.set(node, result);
  }

  function translateAttribute(element, name) {
    const current = element.getAttribute(name);
    if (current === null) return;
    let originals = originalAttributes.get(element);
    let lastTranslations = translatedAttributes.get(element);
    if (!originals) {
      originals = new Map();
      originalAttributes.set(element, originals);
    }
    if (!lastTranslations) {
      lastTranslations = new Map();
      translatedAttributes.set(element, lastTranslations);
    }
    const source = lastTranslations.get(name) === current ? originals.get(name) : current;
    if (source === undefined) return;
    originals.set(name, source);
    const result = translate(source);
    if (current !== result) element.setAttribute(name, result);
    lastTranslations.set(name, result);
  }

  function translateElement(element) {
    const attributeSelector = '[placeholder], [aria-label], [aria-description], [title], [alt], [content]';
    const elementsWithTranslatableAttributes = [];
    if (element.matches && element.matches(attributeSelector)) {
      elementsWithTranslatableAttributes.push(element);
    }
    element.querySelectorAll(attributeSelector).forEach((child) => {
      elementsWithTranslatableAttributes.push(child);
    });
    elementsWithTranslatableAttributes.forEach((target) => {
      ['placeholder', 'aria-label', 'aria-description', 'title', 'alt', 'content'].forEach((attribute) => {
        if (target.hasAttribute(attribute)) translateAttribute(target, attribute);
      });
    });
    const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) translateTextNode(node);
  }

  function translateDocument() {
    document.documentElement.lang = currentLanguage;
    translateElement(document.documentElement);
  }

  function formatCurrency(amount) {
    const formattedAmount = new Intl.NumberFormat(currentLanguage, {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(amount);
    return `₱ ${formattedAmount}`;
  }

  function setLanguage(language) {
    if (!supportedLanguages.has(language)) return false;
    currentLanguage = language;
    translateDocument();
    window.dispatchEvent(new CustomEvent('shopnest:languagechange', {
      detail: { language },
    }));
    return true;
  }

  const observer = new MutationObserver((mutations) => {
    mutations.forEach((mutation) => {
      if (mutation.type === 'characterData') {
        translateTextNode(mutation.target);
        return;
      }
      if (mutation.type === 'attributes') {
        translateAttribute(mutation.target, mutation.attributeName);
        return;
      }
      mutation.addedNodes.forEach((node) => {
        if (node.nodeType === Node.TEXT_NODE) {
          translateTextNode(node);
        } else if (node.nodeType === Node.ELEMENT_NODE) {
          translateElement(node);
        }
      });
    });
  });

  window.ShopNestI18n = {
    getLanguage: () => currentLanguage,
    setLanguage,
    translate,
    formatCurrency,
  };

  document.addEventListener('DOMContentLoaded', () => {
    translateDocument();
    observer.observe(document.documentElement, {
      subtree: true,
      childList: true,
      characterData: true,
      attributes: true,
      attributeFilter: ['placeholder', 'aria-label', 'aria-description', 'title', 'alt', 'content'],
    });
  }, { once: true });
})();
