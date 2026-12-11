import type { IconAnimation, IconNode } from "../types";

import { AcademicCap, AcademicCapAnimation } from "./academic-cap";
import { AdjustmentsHorizontal, AdjustmentsHorizontalAnimation } from "./adjustments-horizontal";
import { AdjustmentsVertical, AdjustmentsVerticalAnimation } from "./adjustments-vertical";
import { ArchiveBoxArrowDown, ArchiveBoxArrowDownAnimation } from "./archive-box-arrow-down";
import { ArchiveBoxXMark, ArchiveBoxXMarkAnimation } from "./archive-box-x-mark";
import { ArchiveBox, ArchiveBoxAnimation } from "./archive-box";
import { ArrowDownCircle, ArrowDownCircleAnimation } from "./arrow-down-circle";
import { ArrowDownLeft, ArrowDownLeftAnimation } from "./arrow-down-left";
import { ArrowDownOnSquareStack, ArrowDownOnSquareStackAnimation } from "./arrow-down-on-square-stack";
import { ArrowDownOnSquare, ArrowDownOnSquareAnimation } from "./arrow-down-on-square";
import { ArrowDownRight, ArrowDownRightAnimation } from "./arrow-down-right";
import { ArrowDownTray, ArrowDownTrayAnimation } from "./arrow-down-tray";
import { ArrowDown, ArrowDownAnimation } from "./arrow-down";
import { ArrowLeftCircle, ArrowLeftCircleAnimation } from "./arrow-left-circle";
import { ArrowLeftEndOnRectangle, ArrowLeftEndOnRectangleAnimation } from "./arrow-left-end-on-rectangle";
import { ArrowLeftStartOnRectangle, ArrowLeftStartOnRectangleAnimation } from "./arrow-left-start-on-rectangle";
import { ArrowLeft, ArrowLeftAnimation } from "./arrow-left";
import { ArrowLongDown, ArrowLongDownAnimation } from "./arrow-long-down";
import { ArrowLongLeft, ArrowLongLeftAnimation } from "./arrow-long-left";
import { ArrowLongRight, ArrowLongRightAnimation } from "./arrow-long-right";
import { ArrowLongUp, ArrowLongUpAnimation } from "./arrow-long-up";
import { ArrowPathRoundedSquare, ArrowPathRoundedSquareAnimation } from "./arrow-path-rounded-square";
import { ArrowPath, ArrowPathAnimation } from "./arrow-path";
import { ArrowRightCircle, ArrowRightCircleAnimation } from "./arrow-right-circle";
import { ArrowRightEndOnRectangle, ArrowRightEndOnRectangleAnimation } from "./arrow-right-end-on-rectangle";
import { ArrowRightStartOnRectangle, ArrowRightStartOnRectangleAnimation } from "./arrow-right-start-on-rectangle";
import { ArrowRight, ArrowRightAnimation } from "./arrow-right";
import { ArrowTopRightOnSquare, ArrowTopRightOnSquareAnimation } from "./arrow-top-right-on-square";
import { ArrowTrendingDown, ArrowTrendingDownAnimation } from "./arrow-trending-down";
import { ArrowTrendingUp, ArrowTrendingUpAnimation } from "./arrow-trending-up";
import { ArrowTurnDownLeft, ArrowTurnDownLeftAnimation } from "./arrow-turn-down-left";
import { ArrowTurnDownRight, ArrowTurnDownRightAnimation } from "./arrow-turn-down-right";
import { ArrowTurnLeftDown, ArrowTurnLeftDownAnimation } from "./arrow-turn-left-down";
import { ArrowTurnLeftUp, ArrowTurnLeftUpAnimation } from "./arrow-turn-left-up";
import { ArrowTurnRightDown, ArrowTurnRightDownAnimation } from "./arrow-turn-right-down";
import { ArrowTurnRightUp, ArrowTurnRightUpAnimation } from "./arrow-turn-right-up";
import { ArrowTurnUpLeft, ArrowTurnUpLeftAnimation } from "./arrow-turn-up-left";
import { ArrowTurnUpRight, ArrowTurnUpRightAnimation } from "./arrow-turn-up-right";
import { ArrowUpCircle, ArrowUpCircleAnimation } from "./arrow-up-circle";
import { ArrowUpLeft, ArrowUpLeftAnimation } from "./arrow-up-left";
import { ArrowUpOnSquareStack, ArrowUpOnSquareStackAnimation } from "./arrow-up-on-square-stack";
import { ArrowUpOnSquare, ArrowUpOnSquareAnimation } from "./arrow-up-on-square";
import { ArrowUpRight, ArrowUpRightAnimation } from "./arrow-up-right";
import { ArrowUpTray, ArrowUpTrayAnimation } from "./arrow-up-tray";
import { ArrowUp, ArrowUpAnimation } from "./arrow-up";
import { ArrowUturnDown, ArrowUturnDownAnimation } from "./arrow-uturn-down";
import { ArrowUturnLeft, ArrowUturnLeftAnimation } from "./arrow-uturn-left";
import { ArrowUturnRight, ArrowUturnRightAnimation } from "./arrow-uturn-right";
import { ArrowUturnUp, ArrowUturnUpAnimation } from "./arrow-uturn-up";
import { ArrowsPointingIn, ArrowsPointingInAnimation } from "./arrows-pointing-in";
import { ArrowsPointingOut, ArrowsPointingOutAnimation } from "./arrows-pointing-out";
import { ArrowsRightLeft, ArrowsRightLeftAnimation } from "./arrows-right-left";
import { ArrowsUpDown, ArrowsUpDownAnimation } from "./arrows-up-down";
import { AtSymbol, AtSymbolAnimation } from "./at-symbol";
import { Backspace, BackspaceAnimation } from "./backspace";
import { Backward, BackwardAnimation } from "./backward";
import { Banknotes, BanknotesAnimation } from "./banknotes";
import { Bars2, Bars2Animation } from "./bars-2";
import { Bars3BottomLeft, Bars3BottomLeftAnimation } from "./bars-3-bottom-left";
import { Bars3BottomRight, Bars3BottomRightAnimation } from "./bars-3-bottom-right";
import { Bars3CenterLeft, Bars3CenterLeftAnimation } from "./bars-3-center-left";
import { Bars3, Bars3Animation } from "./bars-3";
import { Bars4, Bars4Animation } from "./bars-4";
import { BarsArrowDown, BarsArrowDownAnimation } from "./bars-arrow-down";
import { BarsArrowUp, BarsArrowUpAnimation } from "./bars-arrow-up";
import { Battery0, Battery0Animation } from "./battery-0";
import { Battery100, Battery100Animation } from "./battery-100";
import { Battery50, Battery50Animation } from "./battery-50";
import { Beaker, BeakerAnimation } from "./beaker";
import { BellAlert, BellAlertAnimation } from "./bell-alert";
import { BellSlash, BellSlashAnimation } from "./bell-slash";
import { BellSnooze, BellSnoozeAnimation } from "./bell-snooze";
import { Bell, BellAnimation } from "./bell";
import { Bold, BoldAnimation } from "./bold";
import { BoltSlash, BoltSlashAnimation } from "./bolt-slash";
import { Bolt, BoltAnimation } from "./bolt";
import { BookOpen, BookOpenAnimation } from "./book-open";
import { BookmarkSlash, BookmarkSlashAnimation } from "./bookmark-slash";
import { BookmarkSquare, BookmarkSquareAnimation } from "./bookmark-square";
import { Bookmark, BookmarkAnimation } from "./bookmark";
import { Briefcase, BriefcaseAnimation } from "./briefcase";
import { BugAnt, BugAntAnimation } from "./bug-ant";
import { BuildingLibrary, BuildingLibraryAnimation } from "./building-library";
import { BuildingOffice2, BuildingOffice2Animation } from "./building-office-2";
import { BuildingOffice, BuildingOfficeAnimation } from "./building-office";
import { BuildingStorefront, BuildingStorefrontAnimation } from "./building-storefront";
import { Cake, CakeAnimation } from "./cake";
import { Calculator, CalculatorAnimation } from "./calculator";
import { CalendarDateRange, CalendarDateRangeAnimation } from "./calendar-date-range";
import { CalendarDays, CalendarDaysAnimation } from "./calendar-days";
import { Calendar, CalendarAnimation } from "./calendar";
import { Camera, CameraAnimation } from "./camera";
import { ChartBarSquare, ChartBarSquareAnimation } from "./chart-bar-square";
import { ChartBar, ChartBarAnimation } from "./chart-bar";
import { ChartPie, ChartPieAnimation } from "./chart-pie";
import { ChatBubbleBottomCenterText, ChatBubbleBottomCenterTextAnimation } from "./chat-bubble-bottom-center-text";
import { ChatBubbleBottomCenter, ChatBubbleBottomCenterAnimation } from "./chat-bubble-bottom-center";
import { ChatBubbleLeftEllipsis, ChatBubbleLeftEllipsisAnimation } from "./chat-bubble-left-ellipsis";
import { ChatBubbleLeftRight, ChatBubbleLeftRightAnimation } from "./chat-bubble-left-right";
import { ChatBubbleLeft, ChatBubbleLeftAnimation } from "./chat-bubble-left";
import { ChatBubbleOvalLeftEllipsis, ChatBubbleOvalLeftEllipsisAnimation } from "./chat-bubble-oval-left-ellipsis";
import { ChatBubbleOvalLeft, ChatBubbleOvalLeftAnimation } from "./chat-bubble-oval-left";
import { CheckBadge, CheckBadgeAnimation } from "./check-badge";
import { CheckCircle, CheckCircleAnimation } from "./check-circle";
import { Check, CheckAnimation } from "./check";
import { ChevronDoubleDown, ChevronDoubleDownAnimation } from "./chevron-double-down";
import { ChevronDoubleLeft, ChevronDoubleLeftAnimation } from "./chevron-double-left";
import { ChevronDoubleRight, ChevronDoubleRightAnimation } from "./chevron-double-right";
import { ChevronDoubleUp, ChevronDoubleUpAnimation } from "./chevron-double-up";
import { ChevronDown, ChevronDownAnimation } from "./chevron-down";
import { ChevronLeft, ChevronLeftAnimation } from "./chevron-left";
import { ChevronRight, ChevronRightAnimation } from "./chevron-right";
import { ChevronUpDown, ChevronUpDownAnimation } from "./chevron-up-down";
import { ChevronUp, ChevronUpAnimation } from "./chevron-up";
import { CircleStack, CircleStackAnimation } from "./circle-stack";
import { ClipboardDocumentCheck, ClipboardDocumentCheckAnimation } from "./clipboard-document-check";
import { ClipboardDocumentList, ClipboardDocumentListAnimation } from "./clipboard-document-list";
import { ClipboardDocument, ClipboardDocumentAnimation } from "./clipboard-document";
import { Clipboard, ClipboardAnimation } from "./clipboard";
import { Clock, ClockAnimation } from "./clock";
import { CloudArrowDown, CloudArrowDownAnimation } from "./cloud-arrow-down";
import { CloudArrowUp, CloudArrowUpAnimation } from "./cloud-arrow-up";
import { Cloud, CloudAnimation } from "./cloud";
import { CodeBracketSquare, CodeBracketSquareAnimation } from "./code-bracket-square";
import { CodeBracket, CodeBracketAnimation } from "./code-bracket";
import { Cog6Tooth, Cog6ToothAnimation } from "./cog-6-tooth";
import { Cog8Tooth, Cog8ToothAnimation } from "./cog-8-tooth";
import { Cog, CogAnimation } from "./cog";
import { CommandLine, CommandLineAnimation } from "./command-line";
import { ComputerDesktop, ComputerDesktopAnimation } from "./computer-desktop";
import { CpuChip, CpuChipAnimation } from "./cpu-chip";
import { CreditCard, CreditCardAnimation } from "./credit-card";
import { CubeTransparent, CubeTransparentAnimation } from "./cube-transparent";
import { Cube, CubeAnimation } from "./cube";
import { CurrencyBangladeshi, CurrencyBangladeshiAnimation } from "./currency-bangladeshi";
import { CurrencyDollar, CurrencyDollarAnimation } from "./currency-dollar";
import { CurrencyEuro, CurrencyEuroAnimation } from "./currency-euro";
import { CurrencyPound, CurrencyPoundAnimation } from "./currency-pound";
import { CurrencyRupee, CurrencyRupeeAnimation } from "./currency-rupee";
import { CurrencyYen, CurrencyYenAnimation } from "./currency-yen";
import { CursorArrowRays, CursorArrowRaysAnimation } from "./cursor-arrow-rays";
import { CursorArrowRipple, CursorArrowRippleAnimation } from "./cursor-arrow-ripple";
import { DevicePhoneMobile, DevicePhoneMobileAnimation } from "./device-phone-mobile";
import { DeviceTablet, DeviceTabletAnimation } from "./device-tablet";
import { Divide, DivideAnimation } from "./divide";
import { DocumentArrowDown, DocumentArrowDownAnimation } from "./document-arrow-down";
import { DocumentArrowUp, DocumentArrowUpAnimation } from "./document-arrow-up";
import { DocumentChartBar, DocumentChartBarAnimation } from "./document-chart-bar";
import { DocumentCheck, DocumentCheckAnimation } from "./document-check";
import { DocumentCurrencyBangladeshi, DocumentCurrencyBangladeshiAnimation } from "./document-currency-bangladeshi";
import { DocumentCurrencyDollar, DocumentCurrencyDollarAnimation } from "./document-currency-dollar";
import { DocumentCurrencyEuro, DocumentCurrencyEuroAnimation } from "./document-currency-euro";
import { DocumentCurrencyPound, DocumentCurrencyPoundAnimation } from "./document-currency-pound";
import { DocumentCurrencyRupee, DocumentCurrencyRupeeAnimation } from "./document-currency-rupee";
import { DocumentCurrencyYen, DocumentCurrencyYenAnimation } from "./document-currency-yen";
import { DocumentDuplicate, DocumentDuplicateAnimation } from "./document-duplicate";
import { DocumentMagnifyingGlass, DocumentMagnifyingGlassAnimation } from "./document-magnifying-glass";
import { DocumentMinus, DocumentMinusAnimation } from "./document-minus";
import { DocumentPlus, DocumentPlusAnimation } from "./document-plus";
import { DocumentText, DocumentTextAnimation } from "./document-text";
import { Document, DocumentAnimation } from "./document";
import { EllipsisHorizontalCircle, EllipsisHorizontalCircleAnimation } from "./ellipsis-horizontal-circle";
import { EllipsisHorizontal, EllipsisHorizontalAnimation } from "./ellipsis-horizontal";
import { EllipsisVertical, EllipsisVerticalAnimation } from "./ellipsis-vertical";
import { EnvelopeOpen, EnvelopeOpenAnimation } from "./envelope-open";
import { Envelope, EnvelopeAnimation } from "./envelope";
import { Equals, EqualsAnimation } from "./equals";
import { ExclamationCircle, ExclamationCircleAnimation } from "./exclamation-circle";
import { ExclamationTriangle, ExclamationTriangleAnimation } from "./exclamation-triangle";
import { EyeDropper, EyeDropperAnimation } from "./eye-dropper";
import { EyeSlash, EyeSlashAnimation } from "./eye-slash";
import { Eye, EyeAnimation } from "./eye";
import { FaceFrown, FaceFrownAnimation } from "./face-frown";
import { FaceSmile, FaceSmileAnimation } from "./face-smile";
import { Film, FilmAnimation } from "./film";
import { FingerPrint, FingerPrintAnimation } from "./finger-print";
import { Fire, FireAnimation } from "./fire";
import { Flag, FlagAnimation } from "./flag";
import { FolderArrowDown, FolderArrowDownAnimation } from "./folder-arrow-down";
import { FolderMinus, FolderMinusAnimation } from "./folder-minus";
import { FolderOpen, FolderOpenAnimation } from "./folder-open";
import { FolderPlus, FolderPlusAnimation } from "./folder-plus";
import { Folder, FolderAnimation } from "./folder";
import { Forward, ForwardAnimation } from "./forward";
import { Funnel, FunnelAnimation } from "./funnel";
import { Gif, GifAnimation } from "./gif";
import { GiftTop, GiftTopAnimation } from "./gift-top";
import { Gift, GiftAnimation } from "./gift";
import { GlobeAlt, GlobeAltAnimation } from "./globe-alt";
import { GlobeAmericas, GlobeAmericasAnimation } from "./globe-americas";
import { GlobeAsiaAustralia, GlobeAsiaAustraliaAnimation } from "./globe-asia-australia";
import { GlobeEuropeAfrica, GlobeEuropeAfricaAnimation } from "./globe-europe-africa";
import { H1, H1Animation } from "./h1";
import { H2, H2Animation } from "./h2";
import { H3, H3Animation } from "./h3";
import { HandRaised, HandRaisedAnimation } from "./hand-raised";
import { HandThumbDown, HandThumbDownAnimation } from "./hand-thumb-down";
import { HandThumbUp, HandThumbUpAnimation } from "./hand-thumb-up";
import { Hashtag, HashtagAnimation } from "./hashtag";
import { Heart, HeartAnimation } from "./heart";
import { HomeModern, HomeModernAnimation } from "./home-modern";
import { Home, HomeAnimation } from "./home";
import { Identification, IdentificationAnimation } from "./identification";
import { InboxArrowDown, InboxArrowDownAnimation } from "./inbox-arrow-down";
import { InboxStack, InboxStackAnimation } from "./inbox-stack";
import { Inbox, InboxAnimation } from "./inbox";
import { InformationCircle, InformationCircleAnimation } from "./information-circle";
import { Italic, ItalicAnimation } from "./italic";
import { Key, KeyAnimation } from "./key";
import { Language, LanguageAnimation } from "./language";
import { Lifebuoy, LifebuoyAnimation } from "./lifebuoy";
import { LightBulb, LightBulbAnimation } from "./light-bulb";
import { LinkSlash, LinkSlashAnimation } from "./link-slash";
import { Link, LinkAnimation } from "./link";
import { ListBullet, ListBulletAnimation } from "./list-bullet";
import { LockClosed, LockClosedAnimation } from "./lock-closed";
import { LockOpen, LockOpenAnimation } from "./lock-open";
import { MagnifyingGlassCircle, MagnifyingGlassCircleAnimation } from "./magnifying-glass-circle";
import { MagnifyingGlassMinus, MagnifyingGlassMinusAnimation } from "./magnifying-glass-minus";
import { MagnifyingGlassPlus, MagnifyingGlassPlusAnimation } from "./magnifying-glass-plus";
import { MagnifyingGlass, MagnifyingGlassAnimation } from "./magnifying-glass";
import { MapPin, MapPinAnimation } from "./map-pin";
import { Map, MapAnimation } from "./map";
import { Megaphone, MegaphoneAnimation } from "./megaphone";
import { Microphone, MicrophoneAnimation } from "./microphone";
import { MinusCircle, MinusCircleAnimation } from "./minus-circle";
import { Minus, MinusAnimation } from "./minus";
import { Moon, MoonAnimation } from "./moon";
import { MusicalNote, MusicalNoteAnimation } from "./musical-note";
import { Newspaper, NewspaperAnimation } from "./newspaper";
import { NoSymbol, NoSymbolAnimation } from "./no-symbol";
import { NumberedList, NumberedListAnimation } from "./numbered-list";
import { PaintBrush, PaintBrushAnimation } from "./paint-brush";
import { PaperAirplane, PaperAirplaneAnimation } from "./paper-airplane";
import { PaperClip, PaperClipAnimation } from "./paper-clip";
import { PauseCircle, PauseCircleAnimation } from "./pause-circle";
import { Pause, PauseAnimation } from "./pause";
import { PencilSquare, PencilSquareAnimation } from "./pencil-square";
import { Pencil, PencilAnimation } from "./pencil";
import { PercentBadge, PercentBadgeAnimation } from "./percent-badge";
import { PhoneArrowDownLeft, PhoneArrowDownLeftAnimation } from "./phone-arrow-down-left";
import { PhoneArrowUpRight, PhoneArrowUpRightAnimation } from "./phone-arrow-up-right";
import { PhoneXMark, PhoneXMarkAnimation } from "./phone-x-mark";
import { Phone, PhoneAnimation } from "./phone";
import { Photo, PhotoAnimation } from "./photo";
import { PlayCircle, PlayCircleAnimation } from "./play-circle";
import { PlayPause, PlayPauseAnimation } from "./play-pause";
import { Play, PlayAnimation } from "./play";
import { PlusCircle, PlusCircleAnimation } from "./plus-circle";
import { Plus, PlusAnimation } from "./plus";
import { Power, PowerAnimation } from "./power";
import { PresentationChartBar, PresentationChartBarAnimation } from "./presentation-chart-bar";
import { PresentationChartLine, PresentationChartLineAnimation } from "./presentation-chart-line";
import { Printer, PrinterAnimation } from "./printer";
import { PuzzlePiece, PuzzlePieceAnimation } from "./puzzle-piece";
import { QrCode, QrCodeAnimation } from "./qr-code";
import { QuestionMarkCircle, QuestionMarkCircleAnimation } from "./question-mark-circle";
import { QueueList, QueueListAnimation } from "./queue-list";
import { Radio, RadioAnimation } from "./radio";
import { ReceiptPercent, ReceiptPercentAnimation } from "./receipt-percent";
import { ReceiptRefund, ReceiptRefundAnimation } from "./receipt-refund";
import { RectangleGroup, RectangleGroupAnimation } from "./rectangle-group";
import { RectangleStack, RectangleStackAnimation } from "./rectangle-stack";
import { RocketLaunch, RocketLaunchAnimation } from "./rocket-launch";
import { Rss, RssAnimation } from "./rss";
import { Scale, ScaleAnimation } from "./scale";
import { Scissors, ScissorsAnimation } from "./scissors";
import { ServerStack, ServerStackAnimation } from "./server-stack";
import { Server, ServerAnimation } from "./server";
import { Share, ShareAnimation } from "./share";
import { ShieldCheck, ShieldCheckAnimation } from "./shield-check";
import { ShieldExclamation, ShieldExclamationAnimation } from "./shield-exclamation";
import { ShoppingBag, ShoppingBagAnimation } from "./shopping-bag";
import { ShoppingCart, ShoppingCartAnimation } from "./shopping-cart";
import { SignalSlash, SignalSlashAnimation } from "./signal-slash";
import { Signal, SignalAnimation } from "./signal";
import { Slash, SlashAnimation } from "./slash";
import { Sparkles, SparklesAnimation } from "./sparkles";
import { SpeakerWave, SpeakerWaveAnimation } from "./speaker-wave";
import { SpeakerXMark, SpeakerXMarkAnimation } from "./speaker-x-mark";
import { Square2Stack, Square2StackAnimation } from "./square-2-stack";
import { Square3Stack3d, Square3Stack3dAnimation } from "./square-3-stack-3d";
import { Squares2x2, Squares2x2Animation } from "./squares-2x2";
import { SquaresPlus, SquaresPlusAnimation } from "./squares-plus";
import { Star, StarAnimation } from "./star";
import { StopCircle, StopCircleAnimation } from "./stop-circle";
import { Stop, StopAnimation } from "./stop";
import { Strikethrough, StrikethroughAnimation } from "./strikethrough";
import { Sun, SunAnimation } from "./sun";
import { Swatch, SwatchAnimation } from "./swatch";
import { TableCells, TableCellsAnimation } from "./table-cells";
import { Tag, TagAnimation } from "./tag";
import { Ticket, TicketAnimation } from "./ticket";
import { Trash, TrashAnimation } from "./trash";
import { Trophy, TrophyAnimation } from "./trophy";
import { Truck, TruckAnimation } from "./truck";
import { Tv, TvAnimation } from "./tv";
import { Underline, UnderlineAnimation } from "./underline";
import { UserCircle, UserCircleAnimation } from "./user-circle";
import { UserGroup, UserGroupAnimation } from "./user-group";
import { UserMinus, UserMinusAnimation } from "./user-minus";
import { UserPlus, UserPlusAnimation } from "./user-plus";
import { User, UserAnimation } from "./user";
import { Users, UsersAnimation } from "./users";
import { Variable, VariableAnimation } from "./variable";
import { VideoCameraSlash, VideoCameraSlashAnimation } from "./video-camera-slash";
import { VideoCamera, VideoCameraAnimation } from "./video-camera";
import { ViewColumns, ViewColumnsAnimation } from "./view-columns";
import { ViewfinderCircle, ViewfinderCircleAnimation } from "./viewfinder-circle";
import { Wallet, WalletAnimation } from "./wallet";
import { Wifi, WifiAnimation } from "./wifi";
import { Window, WindowAnimation } from "./window";
import { WrenchScrewdriver, WrenchScrewdriverAnimation } from "./wrench-screwdriver";
import { Wrench, WrenchAnimation } from "./wrench";
import { XCircle, XCircleAnimation } from "./x-circle";
import { XMark, XMarkAnimation } from "./x-mark";

export { AcademicCap, AcademicCapAnimation } from "./academic-cap";
export { AdjustmentsHorizontal, AdjustmentsHorizontalAnimation } from "./adjustments-horizontal";
export { AdjustmentsVertical, AdjustmentsVerticalAnimation } from "./adjustments-vertical";
export { ArchiveBoxArrowDown, ArchiveBoxArrowDownAnimation } from "./archive-box-arrow-down";
export { ArchiveBoxXMark, ArchiveBoxXMarkAnimation } from "./archive-box-x-mark";
export { ArchiveBox, ArchiveBoxAnimation } from "./archive-box";
export { ArrowDownCircle, ArrowDownCircleAnimation } from "./arrow-down-circle";
export { ArrowDownLeft, ArrowDownLeftAnimation } from "./arrow-down-left";
export { ArrowDownOnSquareStack, ArrowDownOnSquareStackAnimation } from "./arrow-down-on-square-stack";
export { ArrowDownOnSquare, ArrowDownOnSquareAnimation } from "./arrow-down-on-square";
export { ArrowDownRight, ArrowDownRightAnimation } from "./arrow-down-right";
export { ArrowDownTray, ArrowDownTrayAnimation } from "./arrow-down-tray";
export { ArrowDown, ArrowDownAnimation } from "./arrow-down";
export { ArrowLeftCircle, ArrowLeftCircleAnimation } from "./arrow-left-circle";
export { ArrowLeftEndOnRectangle, ArrowLeftEndOnRectangleAnimation } from "./arrow-left-end-on-rectangle";
export { ArrowLeftStartOnRectangle, ArrowLeftStartOnRectangleAnimation } from "./arrow-left-start-on-rectangle";
export { ArrowLeft, ArrowLeftAnimation } from "./arrow-left";
export { ArrowLongDown, ArrowLongDownAnimation } from "./arrow-long-down";
export { ArrowLongLeft, ArrowLongLeftAnimation } from "./arrow-long-left";
export { ArrowLongRight, ArrowLongRightAnimation } from "./arrow-long-right";
export { ArrowLongUp, ArrowLongUpAnimation } from "./arrow-long-up";
export { ArrowPathRoundedSquare, ArrowPathRoundedSquareAnimation } from "./arrow-path-rounded-square";
export { ArrowPath, ArrowPathAnimation } from "./arrow-path";
export { ArrowRightCircle, ArrowRightCircleAnimation } from "./arrow-right-circle";
export { ArrowRightEndOnRectangle, ArrowRightEndOnRectangleAnimation } from "./arrow-right-end-on-rectangle";
export { ArrowRightStartOnRectangle, ArrowRightStartOnRectangleAnimation } from "./arrow-right-start-on-rectangle";
export { ArrowRight, ArrowRightAnimation } from "./arrow-right";
export { ArrowTopRightOnSquare, ArrowTopRightOnSquareAnimation } from "./arrow-top-right-on-square";
export { ArrowTrendingDown, ArrowTrendingDownAnimation } from "./arrow-trending-down";
export { ArrowTrendingUp, ArrowTrendingUpAnimation } from "./arrow-trending-up";
export { ArrowTurnDownLeft, ArrowTurnDownLeftAnimation } from "./arrow-turn-down-left";
export { ArrowTurnDownRight, ArrowTurnDownRightAnimation } from "./arrow-turn-down-right";
export { ArrowTurnLeftDown, ArrowTurnLeftDownAnimation } from "./arrow-turn-left-down";
export { ArrowTurnLeftUp, ArrowTurnLeftUpAnimation } from "./arrow-turn-left-up";
export { ArrowTurnRightDown, ArrowTurnRightDownAnimation } from "./arrow-turn-right-down";
export { ArrowTurnRightUp, ArrowTurnRightUpAnimation } from "./arrow-turn-right-up";
export { ArrowTurnUpLeft, ArrowTurnUpLeftAnimation } from "./arrow-turn-up-left";
export { ArrowTurnUpRight, ArrowTurnUpRightAnimation } from "./arrow-turn-up-right";
export { ArrowUpCircle, ArrowUpCircleAnimation } from "./arrow-up-circle";
export { ArrowUpLeft, ArrowUpLeftAnimation } from "./arrow-up-left";
export { ArrowUpOnSquareStack, ArrowUpOnSquareStackAnimation } from "./arrow-up-on-square-stack";
export { ArrowUpOnSquare, ArrowUpOnSquareAnimation } from "./arrow-up-on-square";
export { ArrowUpRight, ArrowUpRightAnimation } from "./arrow-up-right";
export { ArrowUpTray, ArrowUpTrayAnimation } from "./arrow-up-tray";
export { ArrowUp, ArrowUpAnimation } from "./arrow-up";
export { ArrowUturnDown, ArrowUturnDownAnimation } from "./arrow-uturn-down";
export { ArrowUturnLeft, ArrowUturnLeftAnimation } from "./arrow-uturn-left";
export { ArrowUturnRight, ArrowUturnRightAnimation } from "./arrow-uturn-right";
export { ArrowUturnUp, ArrowUturnUpAnimation } from "./arrow-uturn-up";
export { ArrowsPointingIn, ArrowsPointingInAnimation } from "./arrows-pointing-in";
export { ArrowsPointingOut, ArrowsPointingOutAnimation } from "./arrows-pointing-out";
export { ArrowsRightLeft, ArrowsRightLeftAnimation } from "./arrows-right-left";
export { ArrowsUpDown, ArrowsUpDownAnimation } from "./arrows-up-down";
export { AtSymbol, AtSymbolAnimation } from "./at-symbol";
export { Backspace, BackspaceAnimation } from "./backspace";
export { Backward, BackwardAnimation } from "./backward";
export { Banknotes, BanknotesAnimation } from "./banknotes";
export { Bars2, Bars2Animation } from "./bars-2";
export { Bars3BottomLeft, Bars3BottomLeftAnimation } from "./bars-3-bottom-left";
export { Bars3BottomRight, Bars3BottomRightAnimation } from "./bars-3-bottom-right";
export { Bars3CenterLeft, Bars3CenterLeftAnimation } from "./bars-3-center-left";
export { Bars3, Bars3Animation } from "./bars-3";
export { Bars4, Bars4Animation } from "./bars-4";
export { BarsArrowDown, BarsArrowDownAnimation } from "./bars-arrow-down";
export { BarsArrowUp, BarsArrowUpAnimation } from "./bars-arrow-up";
export { Battery0, Battery0Animation } from "./battery-0";
export { Battery100, Battery100Animation } from "./battery-100";
export { Battery50, Battery50Animation } from "./battery-50";
export { Beaker, BeakerAnimation } from "./beaker";
export { BellAlert, BellAlertAnimation } from "./bell-alert";
export { BellSlash, BellSlashAnimation } from "./bell-slash";
export { BellSnooze, BellSnoozeAnimation } from "./bell-snooze";
export { Bell, BellAnimation } from "./bell";
export { Bold, BoldAnimation } from "./bold";
export { BoltSlash, BoltSlashAnimation } from "./bolt-slash";
export { Bolt, BoltAnimation } from "./bolt";
export { BookOpen, BookOpenAnimation } from "./book-open";
export { BookmarkSlash, BookmarkSlashAnimation } from "./bookmark-slash";
export { BookmarkSquare, BookmarkSquareAnimation } from "./bookmark-square";
export { Bookmark, BookmarkAnimation } from "./bookmark";
export { Briefcase, BriefcaseAnimation } from "./briefcase";
export { BugAnt, BugAntAnimation } from "./bug-ant";
export { BuildingLibrary, BuildingLibraryAnimation } from "./building-library";
export { BuildingOffice2, BuildingOffice2Animation } from "./building-office-2";
export { BuildingOffice, BuildingOfficeAnimation } from "./building-office";
export { BuildingStorefront, BuildingStorefrontAnimation } from "./building-storefront";
export { Cake, CakeAnimation } from "./cake";
export { Calculator, CalculatorAnimation } from "./calculator";
export { CalendarDateRange, CalendarDateRangeAnimation } from "./calendar-date-range";
export { CalendarDays, CalendarDaysAnimation } from "./calendar-days";
export { Calendar, CalendarAnimation } from "./calendar";
export { Camera, CameraAnimation } from "./camera";
export { ChartBarSquare, ChartBarSquareAnimation } from "./chart-bar-square";
export { ChartBar, ChartBarAnimation } from "./chart-bar";
export { ChartPie, ChartPieAnimation } from "./chart-pie";
export { ChatBubbleBottomCenterText, ChatBubbleBottomCenterTextAnimation } from "./chat-bubble-bottom-center-text";
export { ChatBubbleBottomCenter, ChatBubbleBottomCenterAnimation } from "./chat-bubble-bottom-center";
export { ChatBubbleLeftEllipsis, ChatBubbleLeftEllipsisAnimation } from "./chat-bubble-left-ellipsis";
export { ChatBubbleLeftRight, ChatBubbleLeftRightAnimation } from "./chat-bubble-left-right";
export { ChatBubbleLeft, ChatBubbleLeftAnimation } from "./chat-bubble-left";
export { ChatBubbleOvalLeftEllipsis, ChatBubbleOvalLeftEllipsisAnimation } from "./chat-bubble-oval-left-ellipsis";
export { ChatBubbleOvalLeft, ChatBubbleOvalLeftAnimation } from "./chat-bubble-oval-left";
export { CheckBadge, CheckBadgeAnimation } from "./check-badge";
export { CheckCircle, CheckCircleAnimation } from "./check-circle";
export { Check, CheckAnimation } from "./check";
export { ChevronDoubleDown, ChevronDoubleDownAnimation } from "./chevron-double-down";
export { ChevronDoubleLeft, ChevronDoubleLeftAnimation } from "./chevron-double-left";
export { ChevronDoubleRight, ChevronDoubleRightAnimation } from "./chevron-double-right";
export { ChevronDoubleUp, ChevronDoubleUpAnimation } from "./chevron-double-up";
export { ChevronDown, ChevronDownAnimation } from "./chevron-down";
export { ChevronLeft, ChevronLeftAnimation } from "./chevron-left";
export { ChevronRight, ChevronRightAnimation } from "./chevron-right";
export { ChevronUpDown, ChevronUpDownAnimation } from "./chevron-up-down";
export { ChevronUp, ChevronUpAnimation } from "./chevron-up";
export { CircleStack, CircleStackAnimation } from "./circle-stack";
export { ClipboardDocumentCheck, ClipboardDocumentCheckAnimation } from "./clipboard-document-check";
export { ClipboardDocumentList, ClipboardDocumentListAnimation } from "./clipboard-document-list";
export { ClipboardDocument, ClipboardDocumentAnimation } from "./clipboard-document";
export { Clipboard, ClipboardAnimation } from "./clipboard";
export { Clock, ClockAnimation } from "./clock";
export { CloudArrowDown, CloudArrowDownAnimation } from "./cloud-arrow-down";
export { CloudArrowUp, CloudArrowUpAnimation } from "./cloud-arrow-up";
export { Cloud, CloudAnimation } from "./cloud";
export { CodeBracketSquare, CodeBracketSquareAnimation } from "./code-bracket-square";
export { CodeBracket, CodeBracketAnimation } from "./code-bracket";
export { Cog6Tooth, Cog6ToothAnimation } from "./cog-6-tooth";
export { Cog8Tooth, Cog8ToothAnimation } from "./cog-8-tooth";
export { Cog, CogAnimation } from "./cog";
export { CommandLine, CommandLineAnimation } from "./command-line";
export { ComputerDesktop, ComputerDesktopAnimation } from "./computer-desktop";
export { CpuChip, CpuChipAnimation } from "./cpu-chip";
export { CreditCard, CreditCardAnimation } from "./credit-card";
export { CubeTransparent, CubeTransparentAnimation } from "./cube-transparent";
export { Cube, CubeAnimation } from "./cube";
export { CurrencyBangladeshi, CurrencyBangladeshiAnimation } from "./currency-bangladeshi";
export { CurrencyDollar, CurrencyDollarAnimation } from "./currency-dollar";
export { CurrencyEuro, CurrencyEuroAnimation } from "./currency-euro";
export { CurrencyPound, CurrencyPoundAnimation } from "./currency-pound";
export { CurrencyRupee, CurrencyRupeeAnimation } from "./currency-rupee";
export { CurrencyYen, CurrencyYenAnimation } from "./currency-yen";
export { CursorArrowRays, CursorArrowRaysAnimation } from "./cursor-arrow-rays";
export { CursorArrowRipple, CursorArrowRippleAnimation } from "./cursor-arrow-ripple";
export { DevicePhoneMobile, DevicePhoneMobileAnimation } from "./device-phone-mobile";
export { DeviceTablet, DeviceTabletAnimation } from "./device-tablet";
export { Divide, DivideAnimation } from "./divide";
export { DocumentArrowDown, DocumentArrowDownAnimation } from "./document-arrow-down";
export { DocumentArrowUp, DocumentArrowUpAnimation } from "./document-arrow-up";
export { DocumentChartBar, DocumentChartBarAnimation } from "./document-chart-bar";
export { DocumentCheck, DocumentCheckAnimation } from "./document-check";
export { DocumentCurrencyBangladeshi, DocumentCurrencyBangladeshiAnimation } from "./document-currency-bangladeshi";
export { DocumentCurrencyDollar, DocumentCurrencyDollarAnimation } from "./document-currency-dollar";
export { DocumentCurrencyEuro, DocumentCurrencyEuroAnimation } from "./document-currency-euro";
export { DocumentCurrencyPound, DocumentCurrencyPoundAnimation } from "./document-currency-pound";
export { DocumentCurrencyRupee, DocumentCurrencyRupeeAnimation } from "./document-currency-rupee";
export { DocumentCurrencyYen, DocumentCurrencyYenAnimation } from "./document-currency-yen";
export { DocumentDuplicate, DocumentDuplicateAnimation } from "./document-duplicate";
export { DocumentMagnifyingGlass, DocumentMagnifyingGlassAnimation } from "./document-magnifying-glass";
export { DocumentMinus, DocumentMinusAnimation } from "./document-minus";
export { DocumentPlus, DocumentPlusAnimation } from "./document-plus";
export { DocumentText, DocumentTextAnimation } from "./document-text";
export { Document, DocumentAnimation } from "./document";
export { EllipsisHorizontalCircle, EllipsisHorizontalCircleAnimation } from "./ellipsis-horizontal-circle";
export { EllipsisHorizontal, EllipsisHorizontalAnimation } from "./ellipsis-horizontal";
export { EllipsisVertical, EllipsisVerticalAnimation } from "./ellipsis-vertical";
export { EnvelopeOpen, EnvelopeOpenAnimation } from "./envelope-open";
export { Envelope, EnvelopeAnimation } from "./envelope";
export { Equals, EqualsAnimation } from "./equals";
export { ExclamationCircle, ExclamationCircleAnimation } from "./exclamation-circle";
export { ExclamationTriangle, ExclamationTriangleAnimation } from "./exclamation-triangle";
export { EyeDropper, EyeDropperAnimation } from "./eye-dropper";
export { EyeSlash, EyeSlashAnimation } from "./eye-slash";
export { Eye, EyeAnimation } from "./eye";
export { FaceFrown, FaceFrownAnimation } from "./face-frown";
export { FaceSmile, FaceSmileAnimation } from "./face-smile";
export { Film, FilmAnimation } from "./film";
export { FingerPrint, FingerPrintAnimation } from "./finger-print";
export { Fire, FireAnimation } from "./fire";
export { Flag, FlagAnimation } from "./flag";
export { FolderArrowDown, FolderArrowDownAnimation } from "./folder-arrow-down";
export { FolderMinus, FolderMinusAnimation } from "./folder-minus";
export { FolderOpen, FolderOpenAnimation } from "./folder-open";
export { FolderPlus, FolderPlusAnimation } from "./folder-plus";
export { Folder, FolderAnimation } from "./folder";
export { Forward, ForwardAnimation } from "./forward";
export { Funnel, FunnelAnimation } from "./funnel";
export { Gif, GifAnimation } from "./gif";
export { GiftTop, GiftTopAnimation } from "./gift-top";
export { Gift, GiftAnimation } from "./gift";
export { GlobeAlt, GlobeAltAnimation } from "./globe-alt";
export { GlobeAmericas, GlobeAmericasAnimation } from "./globe-americas";
export { GlobeAsiaAustralia, GlobeAsiaAustraliaAnimation } from "./globe-asia-australia";
export { GlobeEuropeAfrica, GlobeEuropeAfricaAnimation } from "./globe-europe-africa";
export { H1, H1Animation } from "./h1";
export { H2, H2Animation } from "./h2";
export { H3, H3Animation } from "./h3";
export { HandRaised, HandRaisedAnimation } from "./hand-raised";
export { HandThumbDown, HandThumbDownAnimation } from "./hand-thumb-down";
export { HandThumbUp, HandThumbUpAnimation } from "./hand-thumb-up";
export { Hashtag, HashtagAnimation } from "./hashtag";
export { Heart, HeartAnimation } from "./heart";
export { HomeModern, HomeModernAnimation } from "./home-modern";
export { Home, HomeAnimation } from "./home";
export { Identification, IdentificationAnimation } from "./identification";
export { InboxArrowDown, InboxArrowDownAnimation } from "./inbox-arrow-down";
export { InboxStack, InboxStackAnimation } from "./inbox-stack";
export { Inbox, InboxAnimation } from "./inbox";
export { InformationCircle, InformationCircleAnimation } from "./information-circle";
export { Italic, ItalicAnimation } from "./italic";
export { Key, KeyAnimation } from "./key";
export { Language, LanguageAnimation } from "./language";
export { Lifebuoy, LifebuoyAnimation } from "./lifebuoy";
export { LightBulb, LightBulbAnimation } from "./light-bulb";
export { LinkSlash, LinkSlashAnimation } from "./link-slash";
export { Link, LinkAnimation } from "./link";
export { ListBullet, ListBulletAnimation } from "./list-bullet";
export { LockClosed, LockClosedAnimation } from "./lock-closed";
export { LockOpen, LockOpenAnimation } from "./lock-open";
export { MagnifyingGlassCircle, MagnifyingGlassCircleAnimation } from "./magnifying-glass-circle";
export { MagnifyingGlassMinus, MagnifyingGlassMinusAnimation } from "./magnifying-glass-minus";
export { MagnifyingGlassPlus, MagnifyingGlassPlusAnimation } from "./magnifying-glass-plus";
export { MagnifyingGlass, MagnifyingGlassAnimation } from "./magnifying-glass";
export { MapPin, MapPinAnimation } from "./map-pin";
export { Map, MapAnimation } from "./map";
export { Megaphone, MegaphoneAnimation } from "./megaphone";
export { Microphone, MicrophoneAnimation } from "./microphone";
export { MinusCircle, MinusCircleAnimation } from "./minus-circle";
export { Minus, MinusAnimation } from "./minus";
export { Moon, MoonAnimation } from "./moon";
export { MusicalNote, MusicalNoteAnimation } from "./musical-note";
export { Newspaper, NewspaperAnimation } from "./newspaper";
export { NoSymbol, NoSymbolAnimation } from "./no-symbol";
export { NumberedList, NumberedListAnimation } from "./numbered-list";
export { PaintBrush, PaintBrushAnimation } from "./paint-brush";
export { PaperAirplane, PaperAirplaneAnimation } from "./paper-airplane";
export { PaperClip, PaperClipAnimation } from "./paper-clip";
export { PauseCircle, PauseCircleAnimation } from "./pause-circle";
export { Pause, PauseAnimation } from "./pause";
export { PencilSquare, PencilSquareAnimation } from "./pencil-square";
export { Pencil, PencilAnimation } from "./pencil";
export { PercentBadge, PercentBadgeAnimation } from "./percent-badge";
export { PhoneArrowDownLeft, PhoneArrowDownLeftAnimation } from "./phone-arrow-down-left";
export { PhoneArrowUpRight, PhoneArrowUpRightAnimation } from "./phone-arrow-up-right";
export { PhoneXMark, PhoneXMarkAnimation } from "./phone-x-mark";
export { Phone, PhoneAnimation } from "./phone";
export { Photo, PhotoAnimation } from "./photo";
export { PlayCircle, PlayCircleAnimation } from "./play-circle";
export { PlayPause, PlayPauseAnimation } from "./play-pause";
export { Play, PlayAnimation } from "./play";
export { PlusCircle, PlusCircleAnimation } from "./plus-circle";
export { Plus, PlusAnimation } from "./plus";
export { Power, PowerAnimation } from "./power";
export { PresentationChartBar, PresentationChartBarAnimation } from "./presentation-chart-bar";
export { PresentationChartLine, PresentationChartLineAnimation } from "./presentation-chart-line";
export { Printer, PrinterAnimation } from "./printer";
export { PuzzlePiece, PuzzlePieceAnimation } from "./puzzle-piece";
export { QrCode, QrCodeAnimation } from "./qr-code";
export { QuestionMarkCircle, QuestionMarkCircleAnimation } from "./question-mark-circle";
export { QueueList, QueueListAnimation } from "./queue-list";
export { Radio, RadioAnimation } from "./radio";
export { ReceiptPercent, ReceiptPercentAnimation } from "./receipt-percent";
export { ReceiptRefund, ReceiptRefundAnimation } from "./receipt-refund";
export { RectangleGroup, RectangleGroupAnimation } from "./rectangle-group";
export { RectangleStack, RectangleStackAnimation } from "./rectangle-stack";
export { RocketLaunch, RocketLaunchAnimation } from "./rocket-launch";
export { Rss, RssAnimation } from "./rss";
export { Scale, ScaleAnimation } from "./scale";
export { Scissors, ScissorsAnimation } from "./scissors";
export { ServerStack, ServerStackAnimation } from "./server-stack";
export { Server, ServerAnimation } from "./server";
export { Share, ShareAnimation } from "./share";
export { ShieldCheck, ShieldCheckAnimation } from "./shield-check";
export { ShieldExclamation, ShieldExclamationAnimation } from "./shield-exclamation";
export { ShoppingBag, ShoppingBagAnimation } from "./shopping-bag";
export { ShoppingCart, ShoppingCartAnimation } from "./shopping-cart";
export { SignalSlash, SignalSlashAnimation } from "./signal-slash";
export { Signal, SignalAnimation } from "./signal";
export { Slash, SlashAnimation } from "./slash";
export { Sparkles, SparklesAnimation } from "./sparkles";
export { SpeakerWave, SpeakerWaveAnimation } from "./speaker-wave";
export { SpeakerXMark, SpeakerXMarkAnimation } from "./speaker-x-mark";
export { Square2Stack, Square2StackAnimation } from "./square-2-stack";
export { Square3Stack3d, Square3Stack3dAnimation } from "./square-3-stack-3d";
export { Squares2x2, Squares2x2Animation } from "./squares-2x2";
export { SquaresPlus, SquaresPlusAnimation } from "./squares-plus";
export { Star, StarAnimation } from "./star";
export { StopCircle, StopCircleAnimation } from "./stop-circle";
export { Stop, StopAnimation } from "./stop";
export { Strikethrough, StrikethroughAnimation } from "./strikethrough";
export { Sun, SunAnimation } from "./sun";
export { Swatch, SwatchAnimation } from "./swatch";
export { TableCells, TableCellsAnimation } from "./table-cells";
export { Tag, TagAnimation } from "./tag";
export { Ticket, TicketAnimation } from "./ticket";
export { Trash, TrashAnimation } from "./trash";
export { Trophy, TrophyAnimation } from "./trophy";
export { Truck, TruckAnimation } from "./truck";
export { Tv, TvAnimation } from "./tv";
export { Underline, UnderlineAnimation } from "./underline";
export { UserCircle, UserCircleAnimation } from "./user-circle";
export { UserGroup, UserGroupAnimation } from "./user-group";
export { UserMinus, UserMinusAnimation } from "./user-minus";
export { UserPlus, UserPlusAnimation } from "./user-plus";
export { User, UserAnimation } from "./user";
export { Users, UsersAnimation } from "./users";
export { Variable, VariableAnimation } from "./variable";
export { VideoCameraSlash, VideoCameraSlashAnimation } from "./video-camera-slash";
export { VideoCamera, VideoCameraAnimation } from "./video-camera";
export { ViewColumns, ViewColumnsAnimation } from "./view-columns";
export { ViewfinderCircle, ViewfinderCircleAnimation } from "./viewfinder-circle";
export { Wallet, WalletAnimation } from "./wallet";
export { Wifi, WifiAnimation } from "./wifi";
export { Window, WindowAnimation } from "./window";
export { WrenchScrewdriver, WrenchScrewdriverAnimation } from "./wrench-screwdriver";
export { Wrench, WrenchAnimation } from "./wrench";
export { XCircle, XCircleAnimation } from "./x-circle";
export { XMark, XMarkAnimation } from "./x-mark";

export const icons: Record<string, IconNode> = {
  AcademicCap,
  AdjustmentsHorizontal,
  AdjustmentsVertical,
  ArchiveBoxArrowDown,
  ArchiveBoxXMark,
  ArchiveBox,
  ArrowDownCircle,
  ArrowDownLeft,
  ArrowDownOnSquareStack,
  ArrowDownOnSquare,
  ArrowDownRight,
  ArrowDownTray,
  ArrowDown,
  ArrowLeftCircle,
  ArrowLeftEndOnRectangle,
  ArrowLeftStartOnRectangle,
  ArrowLeft,
  ArrowLongDown,
  ArrowLongLeft,
  ArrowLongRight,
  ArrowLongUp,
  ArrowPathRoundedSquare,
  ArrowPath,
  ArrowRightCircle,
  ArrowRightEndOnRectangle,
  ArrowRightStartOnRectangle,
  ArrowRight,
  ArrowTopRightOnSquare,
  ArrowTrendingDown,
  ArrowTrendingUp,
  ArrowTurnDownLeft,
  ArrowTurnDownRight,
  ArrowTurnLeftDown,
  ArrowTurnLeftUp,
  ArrowTurnRightDown,
  ArrowTurnRightUp,
  ArrowTurnUpLeft,
  ArrowTurnUpRight,
  ArrowUpCircle,
  ArrowUpLeft,
  ArrowUpOnSquareStack,
  ArrowUpOnSquare,
  ArrowUpRight,
  ArrowUpTray,
  ArrowUp,
  ArrowUturnDown,
  ArrowUturnLeft,
  ArrowUturnRight,
  ArrowUturnUp,
  ArrowsPointingIn,
  ArrowsPointingOut,
  ArrowsRightLeft,
  ArrowsUpDown,
  AtSymbol,
  Backspace,
  Backward,
  Banknotes,
  Bars2,
  Bars3BottomLeft,
  Bars3BottomRight,
  Bars3CenterLeft,
  Bars3,
  Bars4,
  BarsArrowDown,
  BarsArrowUp,
  Battery0,
  Battery100,
  Battery50,
  Beaker,
  BellAlert,
  BellSlash,
  BellSnooze,
  Bell,
  Bold,
  BoltSlash,
  Bolt,
  BookOpen,
  BookmarkSlash,
  BookmarkSquare,
  Bookmark,
  Briefcase,
  BugAnt,
  BuildingLibrary,
  BuildingOffice2,
  BuildingOffice,
  BuildingStorefront,
  Cake,
  Calculator,
  CalendarDateRange,
  CalendarDays,
  Calendar,
  Camera,
  ChartBarSquare,
  ChartBar,
  ChartPie,
  ChatBubbleBottomCenterText,
  ChatBubbleBottomCenter,
  ChatBubbleLeftEllipsis,
  ChatBubbleLeftRight,
  ChatBubbleLeft,
  ChatBubbleOvalLeftEllipsis,
  ChatBubbleOvalLeft,
  CheckBadge,
  CheckCircle,
  Check,
  ChevronDoubleDown,
  ChevronDoubleLeft,
  ChevronDoubleRight,
  ChevronDoubleUp,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUpDown,
  ChevronUp,
  CircleStack,
  ClipboardDocumentCheck,
  ClipboardDocumentList,
  ClipboardDocument,
  Clipboard,
  Clock,
  CloudArrowDown,
  CloudArrowUp,
  Cloud,
  CodeBracketSquare,
  CodeBracket,
  Cog6Tooth,
  Cog8Tooth,
  Cog,
  CommandLine,
  ComputerDesktop,
  CpuChip,
  CreditCard,
  CubeTransparent,
  Cube,
  CurrencyBangladeshi,
  CurrencyDollar,
  CurrencyEuro,
  CurrencyPound,
  CurrencyRupee,
  CurrencyYen,
  CursorArrowRays,
  CursorArrowRipple,
  DevicePhoneMobile,
  DeviceTablet,
  Divide,
  DocumentArrowDown,
  DocumentArrowUp,
  DocumentChartBar,
  DocumentCheck,
  DocumentCurrencyBangladeshi,
  DocumentCurrencyDollar,
  DocumentCurrencyEuro,
  DocumentCurrencyPound,
  DocumentCurrencyRupee,
  DocumentCurrencyYen,
  DocumentDuplicate,
  DocumentMagnifyingGlass,
  DocumentMinus,
  DocumentPlus,
  DocumentText,
  Document,
  EllipsisHorizontalCircle,
  EllipsisHorizontal,
  EllipsisVertical,
  EnvelopeOpen,
  Envelope,
  Equals,
  ExclamationCircle,
  ExclamationTriangle,
  EyeDropper,
  EyeSlash,
  Eye,
  FaceFrown,
  FaceSmile,
  Film,
  FingerPrint,
  Fire,
  Flag,
  FolderArrowDown,
  FolderMinus,
  FolderOpen,
  FolderPlus,
  Folder,
  Forward,
  Funnel,
  Gif,
  GiftTop,
  Gift,
  GlobeAlt,
  GlobeAmericas,
  GlobeAsiaAustralia,
  GlobeEuropeAfrica,
  H1,
  H2,
  H3,
  HandRaised,
  HandThumbDown,
  HandThumbUp,
  Hashtag,
  Heart,
  HomeModern,
  Home,
  Identification,
  InboxArrowDown,
  InboxStack,
  Inbox,
  InformationCircle,
  Italic,
  Key,
  Language,
  Lifebuoy,
  LightBulb,
  LinkSlash,
  Link,
  ListBullet,
  LockClosed,
  LockOpen,
  MagnifyingGlassCircle,
  MagnifyingGlassMinus,
  MagnifyingGlassPlus,
  MagnifyingGlass,
  MapPin,
  Map,
  Megaphone,
  Microphone,
  MinusCircle,
  Minus,
  Moon,
  MusicalNote,
  Newspaper,
  NoSymbol,
  NumberedList,
  PaintBrush,
  PaperAirplane,
  PaperClip,
  PauseCircle,
  Pause,
  PencilSquare,
  Pencil,
  PercentBadge,
  PhoneArrowDownLeft,
  PhoneArrowUpRight,
  PhoneXMark,
  Phone,
  Photo,
  PlayCircle,
  PlayPause,
  Play,
  PlusCircle,
  Plus,
  Power,
  PresentationChartBar,
  PresentationChartLine,
  Printer,
  PuzzlePiece,
  QrCode,
  QuestionMarkCircle,
  QueueList,
  Radio,
  ReceiptPercent,
  ReceiptRefund,
  RectangleGroup,
  RectangleStack,
  RocketLaunch,
  Rss,
  Scale,
  Scissors,
  ServerStack,
  Server,
  Share,
  ShieldCheck,
  ShieldExclamation,
  ShoppingBag,
  ShoppingCart,
  SignalSlash,
  Signal,
  Slash,
  Sparkles,
  SpeakerWave,
  SpeakerXMark,
  Square2Stack,
  Square3Stack3d,
  Squares2x2,
  SquaresPlus,
  Star,
  StopCircle,
  Stop,
  Strikethrough,
  Sun,
  Swatch,
  TableCells,
  Tag,
  Ticket,
  Trash,
  Trophy,
  Truck,
  Tv,
  Underline,
  UserCircle,
  UserGroup,
  UserMinus,
  UserPlus,
  User,
  Users,
  Variable,
  VideoCameraSlash,
  VideoCamera,
  ViewColumns,
  ViewfinderCircle,
  Wallet,
  Wifi,
  Window,
  WrenchScrewdriver,
  Wrench,
  XCircle,
  XMark,
};

export const animations: Record<string, IconAnimation> = {
  AcademicCap: AcademicCapAnimation,
  AdjustmentsHorizontal: AdjustmentsHorizontalAnimation,
  AdjustmentsVertical: AdjustmentsVerticalAnimation,
  ArchiveBoxArrowDown: ArchiveBoxArrowDownAnimation,
  ArchiveBoxXMark: ArchiveBoxXMarkAnimation,
  ArchiveBox: ArchiveBoxAnimation,
  ArrowDownCircle: ArrowDownCircleAnimation,
  ArrowDownLeft: ArrowDownLeftAnimation,
  ArrowDownOnSquareStack: ArrowDownOnSquareStackAnimation,
  ArrowDownOnSquare: ArrowDownOnSquareAnimation,
  ArrowDownRight: ArrowDownRightAnimation,
  ArrowDownTray: ArrowDownTrayAnimation,
  ArrowDown: ArrowDownAnimation,
  ArrowLeftCircle: ArrowLeftCircleAnimation,
  ArrowLeftEndOnRectangle: ArrowLeftEndOnRectangleAnimation,
  ArrowLeftStartOnRectangle: ArrowLeftStartOnRectangleAnimation,
  ArrowLeft: ArrowLeftAnimation,
  ArrowLongDown: ArrowLongDownAnimation,
  ArrowLongLeft: ArrowLongLeftAnimation,
  ArrowLongRight: ArrowLongRightAnimation,
  ArrowLongUp: ArrowLongUpAnimation,
  ArrowPathRoundedSquare: ArrowPathRoundedSquareAnimation,
  ArrowPath: ArrowPathAnimation,
  ArrowRightCircle: ArrowRightCircleAnimation,
  ArrowRightEndOnRectangle: ArrowRightEndOnRectangleAnimation,
  ArrowRightStartOnRectangle: ArrowRightStartOnRectangleAnimation,
  ArrowRight: ArrowRightAnimation,
  ArrowTopRightOnSquare: ArrowTopRightOnSquareAnimation,
  ArrowTrendingDown: ArrowTrendingDownAnimation,
  ArrowTrendingUp: ArrowTrendingUpAnimation,
  ArrowTurnDownLeft: ArrowTurnDownLeftAnimation,
  ArrowTurnDownRight: ArrowTurnDownRightAnimation,
  ArrowTurnLeftDown: ArrowTurnLeftDownAnimation,
  ArrowTurnLeftUp: ArrowTurnLeftUpAnimation,
  ArrowTurnRightDown: ArrowTurnRightDownAnimation,
  ArrowTurnRightUp: ArrowTurnRightUpAnimation,
  ArrowTurnUpLeft: ArrowTurnUpLeftAnimation,
  ArrowTurnUpRight: ArrowTurnUpRightAnimation,
  ArrowUpCircle: ArrowUpCircleAnimation,
  ArrowUpLeft: ArrowUpLeftAnimation,
  ArrowUpOnSquareStack: ArrowUpOnSquareStackAnimation,
  ArrowUpOnSquare: ArrowUpOnSquareAnimation,
  ArrowUpRight: ArrowUpRightAnimation,
  ArrowUpTray: ArrowUpTrayAnimation,
  ArrowUp: ArrowUpAnimation,
  ArrowUturnDown: ArrowUturnDownAnimation,
  ArrowUturnLeft: ArrowUturnLeftAnimation,
  ArrowUturnRight: ArrowUturnRightAnimation,
  ArrowUturnUp: ArrowUturnUpAnimation,
  ArrowsPointingIn: ArrowsPointingInAnimation,
  ArrowsPointingOut: ArrowsPointingOutAnimation,
  ArrowsRightLeft: ArrowsRightLeftAnimation,
  ArrowsUpDown: ArrowsUpDownAnimation,
  AtSymbol: AtSymbolAnimation,
  Backspace: BackspaceAnimation,
  Backward: BackwardAnimation,
  Banknotes: BanknotesAnimation,
  Bars2: Bars2Animation,
  Bars3BottomLeft: Bars3BottomLeftAnimation,
  Bars3BottomRight: Bars3BottomRightAnimation,
  Bars3CenterLeft: Bars3CenterLeftAnimation,
  Bars3: Bars3Animation,
  Bars4: Bars4Animation,
  BarsArrowDown: BarsArrowDownAnimation,
  BarsArrowUp: BarsArrowUpAnimation,
  Battery0: Battery0Animation,
  Battery100: Battery100Animation,
  Battery50: Battery50Animation,
  Beaker: BeakerAnimation,
  BellAlert: BellAlertAnimation,
  BellSlash: BellSlashAnimation,
  BellSnooze: BellSnoozeAnimation,
  Bell: BellAnimation,
  Bold: BoldAnimation,
  BoltSlash: BoltSlashAnimation,
  Bolt: BoltAnimation,
  BookOpen: BookOpenAnimation,
  BookmarkSlash: BookmarkSlashAnimation,
  BookmarkSquare: BookmarkSquareAnimation,
  Bookmark: BookmarkAnimation,
  Briefcase: BriefcaseAnimation,
  BugAnt: BugAntAnimation,
  BuildingLibrary: BuildingLibraryAnimation,
  BuildingOffice2: BuildingOffice2Animation,
  BuildingOffice: BuildingOfficeAnimation,
  BuildingStorefront: BuildingStorefrontAnimation,
  Cake: CakeAnimation,
  Calculator: CalculatorAnimation,
  CalendarDateRange: CalendarDateRangeAnimation,
  CalendarDays: CalendarDaysAnimation,
  Calendar: CalendarAnimation,
  Camera: CameraAnimation,
  ChartBarSquare: ChartBarSquareAnimation,
  ChartBar: ChartBarAnimation,
  ChartPie: ChartPieAnimation,
  ChatBubbleBottomCenterText: ChatBubbleBottomCenterTextAnimation,
  ChatBubbleBottomCenter: ChatBubbleBottomCenterAnimation,
  ChatBubbleLeftEllipsis: ChatBubbleLeftEllipsisAnimation,
  ChatBubbleLeftRight: ChatBubbleLeftRightAnimation,
  ChatBubbleLeft: ChatBubbleLeftAnimation,
  ChatBubbleOvalLeftEllipsis: ChatBubbleOvalLeftEllipsisAnimation,
  ChatBubbleOvalLeft: ChatBubbleOvalLeftAnimation,
  CheckBadge: CheckBadgeAnimation,
  CheckCircle: CheckCircleAnimation,
  Check: CheckAnimation,
  ChevronDoubleDown: ChevronDoubleDownAnimation,
  ChevronDoubleLeft: ChevronDoubleLeftAnimation,
  ChevronDoubleRight: ChevronDoubleRightAnimation,
  ChevronDoubleUp: ChevronDoubleUpAnimation,
  ChevronDown: ChevronDownAnimation,
  ChevronLeft: ChevronLeftAnimation,
  ChevronRight: ChevronRightAnimation,
  ChevronUpDown: ChevronUpDownAnimation,
  ChevronUp: ChevronUpAnimation,
  CircleStack: CircleStackAnimation,
  ClipboardDocumentCheck: ClipboardDocumentCheckAnimation,
  ClipboardDocumentList: ClipboardDocumentListAnimation,
  ClipboardDocument: ClipboardDocumentAnimation,
  Clipboard: ClipboardAnimation,
  Clock: ClockAnimation,
  CloudArrowDown: CloudArrowDownAnimation,
  CloudArrowUp: CloudArrowUpAnimation,
  Cloud: CloudAnimation,
  CodeBracketSquare: CodeBracketSquareAnimation,
  CodeBracket: CodeBracketAnimation,
  Cog6Tooth: Cog6ToothAnimation,
  Cog8Tooth: Cog8ToothAnimation,
  Cog: CogAnimation,
  CommandLine: CommandLineAnimation,
  ComputerDesktop: ComputerDesktopAnimation,
  CpuChip: CpuChipAnimation,
  CreditCard: CreditCardAnimation,
  CubeTransparent: CubeTransparentAnimation,
  Cube: CubeAnimation,
  CurrencyBangladeshi: CurrencyBangladeshiAnimation,
  CurrencyDollar: CurrencyDollarAnimation,
  CurrencyEuro: CurrencyEuroAnimation,
  CurrencyPound: CurrencyPoundAnimation,
  CurrencyRupee: CurrencyRupeeAnimation,
  CurrencyYen: CurrencyYenAnimation,
  CursorArrowRays: CursorArrowRaysAnimation,
  CursorArrowRipple: CursorArrowRippleAnimation,
  DevicePhoneMobile: DevicePhoneMobileAnimation,
  DeviceTablet: DeviceTabletAnimation,
  Divide: DivideAnimation,
  DocumentArrowDown: DocumentArrowDownAnimation,
  DocumentArrowUp: DocumentArrowUpAnimation,
  DocumentChartBar: DocumentChartBarAnimation,
  DocumentCheck: DocumentCheckAnimation,
  DocumentCurrencyBangladeshi: DocumentCurrencyBangladeshiAnimation,
  DocumentCurrencyDollar: DocumentCurrencyDollarAnimation,
  DocumentCurrencyEuro: DocumentCurrencyEuroAnimation,
  DocumentCurrencyPound: DocumentCurrencyPoundAnimation,
  DocumentCurrencyRupee: DocumentCurrencyRupeeAnimation,
  DocumentCurrencyYen: DocumentCurrencyYenAnimation,
  DocumentDuplicate: DocumentDuplicateAnimation,
  DocumentMagnifyingGlass: DocumentMagnifyingGlassAnimation,
  DocumentMinus: DocumentMinusAnimation,
  DocumentPlus: DocumentPlusAnimation,
  DocumentText: DocumentTextAnimation,
  Document: DocumentAnimation,
  EllipsisHorizontalCircle: EllipsisHorizontalCircleAnimation,
  EllipsisHorizontal: EllipsisHorizontalAnimation,
  EllipsisVertical: EllipsisVerticalAnimation,
  EnvelopeOpen: EnvelopeOpenAnimation,
  Envelope: EnvelopeAnimation,
  Equals: EqualsAnimation,
  ExclamationCircle: ExclamationCircleAnimation,
  ExclamationTriangle: ExclamationTriangleAnimation,
  EyeDropper: EyeDropperAnimation,
  EyeSlash: EyeSlashAnimation,
  Eye: EyeAnimation,
  FaceFrown: FaceFrownAnimation,
  FaceSmile: FaceSmileAnimation,
  Film: FilmAnimation,
  FingerPrint: FingerPrintAnimation,
  Fire: FireAnimation,
  Flag: FlagAnimation,
  FolderArrowDown: FolderArrowDownAnimation,
  FolderMinus: FolderMinusAnimation,
  FolderOpen: FolderOpenAnimation,
  FolderPlus: FolderPlusAnimation,
  Folder: FolderAnimation,
  Forward: ForwardAnimation,
  Funnel: FunnelAnimation,
  Gif: GifAnimation,
  GiftTop: GiftTopAnimation,
  Gift: GiftAnimation,
  GlobeAlt: GlobeAltAnimation,
  GlobeAmericas: GlobeAmericasAnimation,
  GlobeAsiaAustralia: GlobeAsiaAustraliaAnimation,
  GlobeEuropeAfrica: GlobeEuropeAfricaAnimation,
  H1: H1Animation,
  H2: H2Animation,
  H3: H3Animation,
  HandRaised: HandRaisedAnimation,
  HandThumbDown: HandThumbDownAnimation,
  HandThumbUp: HandThumbUpAnimation,
  Hashtag: HashtagAnimation,
  Heart: HeartAnimation,
  HomeModern: HomeModernAnimation,
  Home: HomeAnimation,
  Identification: IdentificationAnimation,
  InboxArrowDown: InboxArrowDownAnimation,
  InboxStack: InboxStackAnimation,
  Inbox: InboxAnimation,
  InformationCircle: InformationCircleAnimation,
  Italic: ItalicAnimation,
  Key: KeyAnimation,
  Language: LanguageAnimation,
  Lifebuoy: LifebuoyAnimation,
  LightBulb: LightBulbAnimation,
  LinkSlash: LinkSlashAnimation,
  Link: LinkAnimation,
  ListBullet: ListBulletAnimation,
  LockClosed: LockClosedAnimation,
  LockOpen: LockOpenAnimation,
  MagnifyingGlassCircle: MagnifyingGlassCircleAnimation,
  MagnifyingGlassMinus: MagnifyingGlassMinusAnimation,
  MagnifyingGlassPlus: MagnifyingGlassPlusAnimation,
  MagnifyingGlass: MagnifyingGlassAnimation,
  MapPin: MapPinAnimation,
  Map: MapAnimation,
  Megaphone: MegaphoneAnimation,
  Microphone: MicrophoneAnimation,
  MinusCircle: MinusCircleAnimation,
  Minus: MinusAnimation,
  Moon: MoonAnimation,
  MusicalNote: MusicalNoteAnimation,
  Newspaper: NewspaperAnimation,
  NoSymbol: NoSymbolAnimation,
  NumberedList: NumberedListAnimation,
  PaintBrush: PaintBrushAnimation,
  PaperAirplane: PaperAirplaneAnimation,
  PaperClip: PaperClipAnimation,
  PauseCircle: PauseCircleAnimation,
  Pause: PauseAnimation,
  PencilSquare: PencilSquareAnimation,
  Pencil: PencilAnimation,
  PercentBadge: PercentBadgeAnimation,
  PhoneArrowDownLeft: PhoneArrowDownLeftAnimation,
  PhoneArrowUpRight: PhoneArrowUpRightAnimation,
  PhoneXMark: PhoneXMarkAnimation,
  Phone: PhoneAnimation,
  Photo: PhotoAnimation,
  PlayCircle: PlayCircleAnimation,
  PlayPause: PlayPauseAnimation,
  Play: PlayAnimation,
  PlusCircle: PlusCircleAnimation,
  Plus: PlusAnimation,
  Power: PowerAnimation,
  PresentationChartBar: PresentationChartBarAnimation,
  PresentationChartLine: PresentationChartLineAnimation,
  Printer: PrinterAnimation,
  PuzzlePiece: PuzzlePieceAnimation,
  QrCode: QrCodeAnimation,
  QuestionMarkCircle: QuestionMarkCircleAnimation,
  QueueList: QueueListAnimation,
  Radio: RadioAnimation,
  ReceiptPercent: ReceiptPercentAnimation,
  ReceiptRefund: ReceiptRefundAnimation,
  RectangleGroup: RectangleGroupAnimation,
  RectangleStack: RectangleStackAnimation,
  RocketLaunch: RocketLaunchAnimation,
  Rss: RssAnimation,
  Scale: ScaleAnimation,
  Scissors: ScissorsAnimation,
  ServerStack: ServerStackAnimation,
  Server: ServerAnimation,
  Share: ShareAnimation,
  ShieldCheck: ShieldCheckAnimation,
  ShieldExclamation: ShieldExclamationAnimation,
  ShoppingBag: ShoppingBagAnimation,
  ShoppingCart: ShoppingCartAnimation,
  SignalSlash: SignalSlashAnimation,
  Signal: SignalAnimation,
  Slash: SlashAnimation,
  Sparkles: SparklesAnimation,
  SpeakerWave: SpeakerWaveAnimation,
  SpeakerXMark: SpeakerXMarkAnimation,
  Square2Stack: Square2StackAnimation,
  Square3Stack3d: Square3Stack3dAnimation,
  Squares2x2: Squares2x2Animation,
  SquaresPlus: SquaresPlusAnimation,
  Star: StarAnimation,
  StopCircle: StopCircleAnimation,
  Stop: StopAnimation,
  Strikethrough: StrikethroughAnimation,
  Sun: SunAnimation,
  Swatch: SwatchAnimation,
  TableCells: TableCellsAnimation,
  Tag: TagAnimation,
  Ticket: TicketAnimation,
  Trash: TrashAnimation,
  Trophy: TrophyAnimation,
  Truck: TruckAnimation,
  Tv: TvAnimation,
  Underline: UnderlineAnimation,
  UserCircle: UserCircleAnimation,
  UserGroup: UserGroupAnimation,
  UserMinus: UserMinusAnimation,
  UserPlus: UserPlusAnimation,
  User: UserAnimation,
  Users: UsersAnimation,
  Variable: VariableAnimation,
  VideoCameraSlash: VideoCameraSlashAnimation,
  VideoCamera: VideoCameraAnimation,
  ViewColumns: ViewColumnsAnimation,
  ViewfinderCircle: ViewfinderCircleAnimation,
  Wallet: WalletAnimation,
  Wifi: WifiAnimation,
  Window: WindowAnimation,
  WrenchScrewdriver: WrenchScrewdriverAnimation,
  Wrench: WrenchAnimation,
  XCircle: XCircleAnimation,
  XMark: XMarkAnimation,
};
