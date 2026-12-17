import styles from '@styles/Icon.module.css';
import { cx } from '@utils';
import {
	ArrowLeft,
	ArrowRight,
	ArrowUpDown,
	Bell,
	Calendar,
	Check,
	CheckCircle,
	ChevronDown,
	ChevronLeft,
	ChevronRight,
	ChevronUp,
	CircleQuestionMark,
	Clock,
	Copy,
	Download,
	Ellipsis,
	ExternalLink,
	Eye,
	EyeOff,
	File,
	Folder,
	House,
	Info,
	Link,
	ListFilter,
	LoaderCircle,
	Lock,
	LockOpen,
	LogOut,
	Mail,
	Menu,
	Minus,
	Moon,
	Paperclip,
	Pencil,
	Plus,
	RefreshCw,
	Rocket,
	Save,
	Search,
	Settings,
	Star,
	Sun,
	Trash2,
	TriangleAlert,
	Upload,
	User,
	X,
	XCircle,
	Zap,
} from 'lucide-preact';
import type { FunctionComponent } from 'preact';

/**
 * All icons exposed by the library. Add to this enum when introducing a new icon.
 *
 * Members are named for what the icon means to the user (`dismiss`, `expand`), never for
 * the picture that currently represents it (`x`, `chevronDown`) — the picture may change.
 */
export enum IconName {
	add = 'add',
	attach = 'attach',
	back = 'back',
	calendar = 'calendar',
	collapse = 'collapse',
	copy = 'copy',
	darkTheme = 'darkTheme',
	delete = 'delete',
	dismiss = 'dismiss',
	download = 'download',
	edit = 'edit',
	email = 'email',
	error = 'error',
	expand = 'expand',
	externalLink = 'externalLink',
	favorite = 'favorite',
	file = 'file',
	filter = 'filter',
	folder = 'folder',
	forward = 'forward',
	help = 'help',
	hidePassword = 'hidePassword',
	home = 'home',
	info = 'info',
	launch = 'launch',
	lightTheme = 'lightTheme',
	link = 'link',
	loading = 'loading',
	locked = 'locked',
	menu = 'menu',
	moreActions = 'moreActions',
	next = 'next',
	notification = 'notification',
	previous = 'previous',
	quickAction = 'quickAction',
	refresh = 'refresh',
	remove = 'remove',
	save = 'save',
	search = 'search',
	selected = 'selected',
	settings = 'settings',
	showPassword = 'showPassword',
	signOut = 'signOut',
	sort = 'sort',
	success = 'success',
	time = 'time',
	unlocked = 'unlocked',
	upload = 'upload',
	user = 'user',
	warning = 'warning',
}

/** Props for {@link Icon}. Also serves as the base type for icon props across library components. */
export interface IIconProps {
	/** Semantic name determining which icon to render. */
	name: IconName;
	/**
	 * Optional CSS class for size or color overrides. The default size is `1em × 1em`.
	 * Pass a class with `width`/`height` to override — no `size` prop needed.
	 */
	class?: string | undefined;
}

// Exhaustive map — TypeScript errors if an IconName member is missing.
// Uses `satisfies` for the key check while preserving inferred LucideIcon types,
// avoiding `exactOptionalPropertyTypes` conflicts with ComponentType<T>.
const iconMap = {
	[IconName.add]: Plus,
	[IconName.attach]: Paperclip,
	[IconName.back]: ArrowLeft,
	[IconName.calendar]: Calendar,
	[IconName.collapse]: ChevronUp,
	[IconName.copy]: Copy,
	[IconName.darkTheme]: Moon,
	[IconName.delete]: Trash2,
	[IconName.dismiss]: X,
	[IconName.download]: Download,
	[IconName.edit]: Pencil,
	[IconName.email]: Mail,
	[IconName.error]: XCircle,
	[IconName.expand]: ChevronDown,
	[IconName.externalLink]: ExternalLink,
	[IconName.favorite]: Star,
	[IconName.file]: File,
	[IconName.filter]: ListFilter,
	[IconName.folder]: Folder,
	[IconName.forward]: ArrowRight,
	[IconName.help]: CircleQuestionMark,
	[IconName.hidePassword]: EyeOff,
	[IconName.home]: House,
	[IconName.info]: Info,
	[IconName.launch]: Rocket,
	[IconName.lightTheme]: Sun,
	[IconName.link]: Link,
	[IconName.loading]: LoaderCircle,
	[IconName.locked]: Lock,
	[IconName.menu]: Menu,
	[IconName.moreActions]: Ellipsis,
	[IconName.next]: ChevronRight,
	[IconName.notification]: Bell,
	[IconName.previous]: ChevronLeft,
	[IconName.quickAction]: Zap,
	[IconName.refresh]: RefreshCw,
	[IconName.remove]: Minus,
	[IconName.save]: Save,
	[IconName.search]: Search,
	[IconName.selected]: Check,
	[IconName.settings]: Settings,
	[IconName.showPassword]: Eye,
	[IconName.signOut]: LogOut,
	[IconName.sort]: ArrowUpDown,
	[IconName.success]: CheckCircle,
	[IconName.time]: Clock,
	[IconName.unlocked]: LockOpen,
	[IconName.upload]: Upload,
	[IconName.user]: User,
	[IconName.warning]: TriangleAlert,
} satisfies { [key in IconName]: unknown };

/**
 * Renders a single icon by semantic name. Icons are `aria-hidden="true"` by default
 * (set by lucide) — the surrounding context (visible text or `aria-label`) must provide
 * accessible meaning.
 *
 * Defaults to `1em × 1em`; override via the `class` prop.
 *
 * Never import lucide-preact directly in library components — use this component instead.
 * Swapping the underlying icon library requires changing only this file.
 */
const Icon: FunctionComponent<IIconProps> = (props) => {
	const { name, class: className } = props;
	const LucideIcon = iconMap[name];
	return <LucideIcon class={cx(styles.icon, className)} />;
};

export default Icon;
