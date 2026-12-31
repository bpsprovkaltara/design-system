/* ============================================================
   @bpsprovkaltara/design-system — Public API
   Version 4.5.0
   ============================================================ */
import '../colors_and_type.css'

/* === Utilities === */
export { cn } from '@/lib/utils'

/* === Primitives === */
export {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from '@/components/ui/accordion'
export { Collapsible, CollapsibleTrigger, CollapsibleContent } from '@/components/ui/collapsible'
export { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert'
export { Avatar, AvatarImage, AvatarFallback, AvatarGroup } from '@/components/ui/avatar'
export { Badge } from '@/components/ui/badge'
export { BadgeTooltip } from '@/components/ui/badge-tooltip'
export type { BadgeTooltipProps } from '@/components/ui/badge-tooltip'
export { RowDetailLink } from '@/components/ui/row-detail-link'
export type { RowDetailLinkProps } from '@/components/ui/row-detail-link'
export {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
  BreadcrumbEllipsis,
} from '@/components/ui/breadcrumb'
export { Button, buttonVariants } from '@/components/ui/button'
export type { ButtonProps } from '@/components/ui/button'
export { LinkButton } from '@/components/ui/link-button'
export type { LinkButtonProps } from '@/components/ui/link-button'
export { Calendar } from '@/components/ui/calendar'
export {
  type CarouselApi,
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
} from '@/components/ui/carousel'
export {
  Card,
  CardHeader,
  CardFooter,
  CardTitle,
  CardDescription,
  CardContent,
  cardVariants,
} from '@/components/ui/card'
export type { CardProps } from '@/components/ui/card'
export { Checkbox } from '@/components/ui/checkbox'
export { CheckboxInput } from '@/components/ui/checkbox-input'
export type { CheckboxInputProps } from '@/components/ui/checkbox-input'
export {
  Command,
  CommandDialog,
  CommandInput,
  CommandList,
  CommandEmpty,
  CommandGroup,
  CommandItem,
  CommandShortcut,
  CommandSeparator,
} from '@/components/ui/command'
export { Kbd } from '@/components/ui/kbd'
export {
  Dialog,
  DialogPortal,
  DialogOverlay,
  DialogTrigger,
  DialogClose,
  DialogContent,
  DialogHeader,
  DialogFooter,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog'
export {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuCheckboxItem,
  DropdownMenuRadioItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuGroup,
  DropdownMenuPortal,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuRadioGroup,
} from '@/components/ui/dropdown-menu'
export {
  Drawer,
  DrawerPortal,
  DrawerOverlay,
  DrawerTrigger,
  DrawerClose,
  DrawerContent,
  DrawerHeader,
  DrawerFooter,
  DrawerTitle,
  DrawerDescription,
} from '@/components/ui/drawer'
export {
  DescriptionList,
  DescriptionListItem,
  DescriptionTerm,
  DescriptionDetails,
} from '@/components/ui/description-list'
export { FileUpload } from '@/components/ui/file-upload'
export type { FileUploadProps } from '@/components/ui/file-upload'
export {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormDescription,
  FormMessage,
  useFormField,
} from '@/components/ui/form'
export { FormError } from '@/components/ui/form-error'
export type { FormErrorProps } from '@/components/ui/form-error'
export { Input } from '@/components/ui/input'
export { Label } from '@/components/ui/label'
export {
  navigationMenuTriggerStyle,
  NavigationMenu,
  NavigationMenuList,
  NavigationMenuItem,
  NavigationMenuContent,
  NavigationMenuTrigger,
  NavigationMenuLink,
  NavigationMenuIndicator,
  NavigationMenuViewport,
} from '@/components/ui/navigation-menu'
export {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '@/components/ui/pagination'
export type { PaginationLinkProps, PaginationLinkRenderProps } from '@/components/ui/pagination'
export { Popover, PopoverTrigger, PopoverContent } from '@/components/ui/popover'
export { Progress } from '@/components/ui/progress'
export { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
export { ScrollArea, ScrollBar } from '@/components/ui/scroll-area'
export {
  Select,
  SelectGroup,
  SelectValue,
  SelectTrigger,
  SelectContent,
  SelectLabel,
  SelectItem,
  SelectSeparator,
  SelectScrollUpButton,
  SelectScrollDownButton,
} from '@/components/ui/select'
export { Separator } from '@/components/ui/separator'
export {
  Sheet,
  SheetPortal,
  SheetOverlay,
  SheetTrigger,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetFooter,
  SheetTitle,
  SheetDescription,
} from '@/components/ui/sheet'
export { Skeleton } from '@/components/ui/skeleton'
export { Slider } from '@/components/ui/slider'
export { Spinner } from '@/components/ui/spinner'
export type { SpinnerProps } from '@/components/ui/spinner'
export { StatusBadge, statusBadgeVariants } from '@/components/ui/status-badge'
export type { StatusBadgeProps } from '@/components/ui/status-badge'
export { Switch } from '@/components/ui/switch'
export {
  Table,
  TableHeader,
  TableBody,
  TableFooter,
  TableHead,
  TableRow,
  TableCell,
  TableCaption,
} from '@/components/ui/table'
export { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
export { Textarea } from '@/components/ui/textarea'
export { Toggle, toggleVariants } from '@/components/ui/toggle'
export type { ToggleProps } from '@/components/ui/toggle'
export { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
export type { ToggleGroupProps, ToggleGroupItemProps } from '@/components/ui/toggle-group'
export {
  Toast,
  ToastAction,
  ToastClose,
  ToastDescription,
  ToastProvider,
  ToastTitle,
  ToastViewport,
} from '@/components/ui/toast'
export { Toaster } from '@/components/ui/toaster'
export { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'

/* === BPS Custom Components === */
export { Combobox } from '@/components/ui/combobox'
export type { ComboboxProps, ComboboxOption } from '@/components/ui/combobox'
export { AppTopbar } from '@/components/ui/app-topbar'
export type { AppTopbarProps } from '@/components/ui/app-topbar'
export { AppSidebar } from '@/components/ui/app-sidebar'
export type {
  AppSidebarProps,
  AppSidebarNavItem,
  AppSidebarNavGroup,
} from '@/components/ui/app-sidebar'
export { AppShell } from '@/components/ui/app-shell'
export type { AppShellProps } from '@/components/ui/app-shell'
export { ThemeToggle, useTheme } from '@/components/ui/theme-toggle'
export type { ThemeToggleProps, ThemeMode } from '@/components/ui/theme-toggle'
export { ConfirmActionDialog, ConfirmDialog } from '@/components/ui/confirm-action-dialog'
export type {
  ConfirmActionDialogProps,
  ConfirmDialogProps,
} from '@/components/ui/confirm-action-dialog'
export { FormDialog } from '@/components/ui/form-dialog'
export type { FormDialogProps } from '@/components/ui/form-dialog'
export { FormSheet } from '@/components/ui/form-sheet'
export type { FormSheetProps } from '@/components/ui/form-sheet'
export { NotificationPopover } from '@/components/ui/notification-popover'
export type { NotificationPopoverProps } from '@/components/ui/notification-popover'
export { CommandSearch } from '@/components/ui/command-search'
export type { CommandSearchProps } from '@/components/ui/command-search'
export { SidebarAccount } from '@/components/ui/sidebar-account'
export type { SidebarAccountProps, SidebarAccountRole } from '@/components/ui/sidebar-account'
export { BulkActionBar } from '@/components/ui/bulk-action-bar'
export type { BulkActionBarProps, BulkAction } from '@/components/ui/bulk-action-bar'
export { DataStatePanel } from '@/components/ui/data-state-panel'
export type { DataStatePanelProps } from '@/components/ui/data-state-panel'
export { DataTable } from '@/components/ui/data-table'
export type {
  DataTableProps,
  DataTableColumn,
  DataTablePagination,
} from '@/components/ui/data-table'
export { DatePicker } from '@/components/ui/date-picker'
export type { DatePickerProps } from '@/components/ui/date-picker'
export { DateInput } from '@/components/ui/date-input'
export { SelectInput } from '@/components/ui/select-input'
export { DateRangePicker } from '@/components/ui/date-range-picker'
export type { DateRangePickerProps } from '@/components/ui/date-range-picker'
export { FilterBar, DocumentFilterBar } from '@/components/ui/filter-bar'
export type {
  FilterBarProps,
  FilterBarValue,
  FilterOption,
  FilterField,
  DocumentFilterBarProps,
} from '@/components/ui/filter-bar'
export { FormSection } from '@/components/ui/form-section'
export type { FormSectionProps } from '@/components/ui/form-section'
export { KpiCard } from '@/components/ui/kpi-card'
export type { KpiCardProps, KpiAccent } from '@/components/ui/kpi-card'
export { PageHeader } from '@/components/ui/page-header'
export type { PageHeaderProps } from '@/components/ui/page-header'
export { PerformanceCard } from '@/components/ui/performance-card'
export type { PerformanceCardProps } from '@/components/ui/performance-card'
export { ProgressAudit } from '@/components/ui/progress-audit'
export type { ProgressAuditProps } from '@/components/ui/progress-audit'
export { ReviewTimeline } from '@/components/ui/review-timeline'
export type { ReviewTimelineProps, ReviewTimelineItem } from '@/components/ui/review-timeline'
export { ValidationSummary } from '@/components/ui/validation-summary'
export type { ValidationSummaryProps, ValidationItem } from '@/components/ui/validation-summary'
export { YearSelect } from '@/components/ui/year-select'
export type { YearSelectProps } from '@/components/ui/year-select'
export { NumberField } from '@/components/ui/number-field'
export type { NumberFieldProps } from '@/components/ui/number-field'
export { MapLegend } from '@/components/ui/map-legend'
export type { MapLegendProps, MapLegendItem } from '@/components/ui/map-legend'
export { SkipLink } from '@/components/ui/skip-link'
export type { SkipLinkProps } from '@/components/ui/skip-link'
export { TableEmpty } from '@/components/ui/table-empty'
export type { TableEmptyProps } from '@/components/ui/table-empty'
export { TablePagination } from '@/components/ui/table-pagination'
export type { TablePaginationProps } from '@/components/ui/table-pagination'

/* === Charts === */
export { Sparkline, BarChart } from '@/components/ui/chart'
export type { SparklineProps, BarChartProps, BarChartItem } from '@/components/ui/chart'

/* === Stepper === */
export { Stepper } from '@/components/ui/stepper'
export type { StepperProps, Step, StepStatus } from '@/components/ui/stepper'

/* === Patterns === */
export { EmptyState } from '@/components/patterns/empty-state'
export type { EmptyStateProps } from '@/components/patterns/empty-state'
export { SectionCard } from '@/components/patterns/section-card'
export type { SectionCardProps } from '@/components/patterns/section-card'
export { DataTableCard } from '@/components/patterns/data-table-card'
export type {
  DataTableCardProps,
  DataTableCardSummaryItem,
} from '@/components/patterns/data-table-card'
export { ListToolbar } from '@/components/patterns/list-toolbar'
export type {
  ListToolbarProps,
  ListToolbarSearch,
  ListToolbarActiveFilter,
} from '@/components/patterns/list-toolbar'
export { FilterChips } from '@/components/patterns/filter-chips'
export type {
  FilterChipsProps,
  FilterChipItem,
  FilterChipButtonItem,
} from '@/components/patterns/filter-chips'
export { SectionTabs, resolveActiveTab } from '@/components/patterns/section-tabs'
export type { SectionTabsProps, SectionTab } from '@/components/patterns/section-tabs'
export { createMapStyle, mapPalette, MAP_LABEL_LAYER } from '@/components/patterns/map-style'
export type { MapPalette, MapStyle, MapStyleOptions } from '@/components/patterns/map-style'
export { PageSkeleton } from '@/components/patterns/page-skeleton'
export type { PageSkeletonProps, PageSkeletonVariant } from '@/components/patterns/page-skeleton'

/* === Hooks === */
export { useToast } from '@/hooks/use-toast'
export { usePersistedCollapsed } from '@/hooks/use-persisted-collapsed'
