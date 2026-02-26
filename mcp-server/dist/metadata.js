export const COMPONENT_METADATA = [
    {
        name: "BiaAccordion",
        folderName: "bia-accordion",
        fileName: "BiaAccordion.tsx",
        scssFileName: "BiaAccordion.module.scss",
        description: "Expandable/collapsible accordion sections. Wrapper around MUI Accordion with custom styles, expand icon, and header/content separation.",
        category: "Layout",
        dependencies: ["@mui/material"],
        propsInterface: `interface BiaAccordionProps extends Omit<AccordionProps, 'children' | 'title'> {
  header: React.ReactNode;
  children: React.ReactNode;
  className?: string;
  summaryClassName?: string;
  detailsClassName?: string;
  expandIcon?: React.ReactNode;
  summaryProps?: Omit<AccordionSummaryProps, 'expandIcon' | 'children'>;
  detailsProps?: Omit<AccordionDetailsProps, 'children'>;
}`,
        usage: `<BiaAccordion header="Sección 1">
  <p>Contenido de la sección</p>
</BiaAccordion>

<BiaAccordion header="Expandida por defecto" defaultExpanded>
  <p>Contenido visible inicialmente</p>
</BiaAccordion>`,
    },
    {
        name: "BiaAddImage",
        folderName: "bia-add-image",
        fileName: "BiaAddImage.tsx",
        scssFileName: "BiaAddImage.module.scss",
        description: "Image upload component with file input, preview thumbnails, and ability to remove existing or newly uploaded images. Supports multiple file selection.",
        category: "Input",
        dependencies: [],
        propsInterface: `interface BiaAddImageProps {
  title?: string;
  required?: boolean;
  editable?: boolean;
  typeAllowedText?: string;
  selectFileText?: string;
  addMoreFilesText?: string;
  inputRef?: React.Ref<HTMLInputElement | null>;
  onUploadClick?: () => void;
  onFileChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  existingFiles?: string[];
  uploadedFiles?: File[];
  filePreviewUrls?: string[];
  onRemoveExistingFile?: (url: string) => void;
  onRemoveFile?: (index: number) => void;
  className?: string;
}`,
        usage: `const inputRef = useRef<HTMLInputElement>(null);
const [files, setFiles] = useState<File[]>([]);
const [previews, setPreviews] = useState<string[]>([]);

<BiaAddImage
  title="Imágenes del producto"
  required
  inputRef={inputRef}
  onUploadClick={() => inputRef.current?.click()}
  onFileChange={(e) => {
    const newFiles = Array.from(e.target.files || []);
    setFiles(prev => [...prev, ...newFiles]);
    setPreviews(prev => [...prev, ...newFiles.map(f => URL.createObjectURL(f))]);
  }}
  uploadedFiles={files}
  filePreviewUrls={previews}
  onRemoveFile={(index) => {
    setFiles(prev => prev.filter((_, i) => i !== index));
    setPreviews(prev => prev.filter((_, i) => i !== index));
  }}
/>`,
    },
    {
        name: "BiaAlert",
        folderName: "bia-alert",
        fileName: "BiaAlert.tsx",
        scssFileName: "BiaAlert.module.scss",
        description: "Alert/notification component. Supports fixed (inline) and floating (fixed position) modes, multiple severity levels (error, info, success, warning), and entrance/exit animations.",
        category: "Feedback",
        dependencies: ["@mui/material"],
        propsInterface: `interface BiaAlertProps extends AlertProps {
  severity?: 'error' | 'info' | 'success' | 'warning';
  variant?: 'filled' | 'outlined' | 'standard';
  type?: 'fixed' | 'floating';
  position?: 'top-left' | 'top-center' | 'top-right' | 'bottom-left' | 'bottom-center' | 'bottom-right';
  title?: string;
  description?: string;
  isExiting?: boolean;
  className?: string;
}`,
        usage: `<BiaAlert
  severity="error"
  variant="filled"
  title="Error"
  description="Ha ocurrido un error inesperado"
  onClose={() => setShowAlert(false)}
/>

<BiaAlert
  severity="success"
  type="floating"
  position="top-right"
  title="Guardado"
  description="Los cambios se guardaron correctamente"
/>`,
    },
    {
        name: "BiaBreadcrumbs",
        folderName: "bia-breadcrumbs",
        fileName: "BiaBreadcrumbs.tsx",
        scssFileName: "BiaBreadcrumbs.module.scss",
        description: "Navigation breadcrumbs with icon support, custom separators, and click handlers. Wrapper around MUI Breadcrumbs.",
        category: "Navigation",
        dependencies: ["@mui/material"],
        propsInterface: `interface BreadcrumbItem {
  label: string;
  href?: string;
  onClick?: () => void;
  icon?: string;
}

interface BiaBreadcrumbsProps extends Omit<BreadcrumbsProps, 'children'> {
  items: BreadcrumbItem[];
  className?: string;
  separator?: React.ReactNode;
}`,
        usage: `<BiaBreadcrumbs
  items={[
    { label: 'Inicio', href: '/', icon: 'faHome' },
    { label: 'Módulo', href: '/modulo' },
    { label: 'Página actual' }
  ]}
/>`,
    },
    {
        name: "BiaButton",
        folderName: "bia-button",
        fileName: "BiaButton.tsx",
        scssFileName: "BiaButton.module.scss",
        description: "Button component with loading state support. Wrapper around MUI Button with consistent styles, rounded corners, and disabled-while-loading behavior.",
        category: "Input",
        dependencies: ["@mui/material"],
        propsInterface: `interface BiaButtonProps extends ButtonProps {
  variant?: 'contained' | 'outlined' | 'text';
  className?: string;
  isLoading?: boolean;
  loadingText?: string;
}`,
        usage: `<BiaButton variant="contained" onClick={handleClick}>
  Enviar
</BiaButton>

<BiaButton
  type="submit"
  variant="contained"
  fullWidth
  isLoading={isSubmitting}
  loadingText="Guardando..."
>
  Guardar
</BiaButton>

<BiaButton variant="outlined" onClick={handleCancel}>
  Cancelar
</BiaButton>`,
    },
    {
        name: "BiaChip",
        folderName: "bia-chip",
        fileName: "BiaChip.tsx",
        scssFileName: "BiaChip.module.scss",
        description: "Chip/badge component with optional label-change animation (pulse effect). Wrapper around MUI Chip.",
        category: "Display",
        dependencies: ["@mui/material"],
        propsInterface: `interface BiaChipProps extends Omit<ChipProps, 'classes'> {
  className?: string;
  animate?: boolean;
}`,
        usage: `<BiaChip label="Activo" color="success" />
<BiaChip label={count.toString()} animate color="primary" />
<BiaChip label="Etiqueta" onDelete={handleDelete} />`,
    },
    {
        name: "BiaDatePickerSimple",
        folderName: "bia-date-picker",
        fileName: "datePickerSimple.tsx",
        scssFileName: "datePickerSimple.module.scss",
        description: "Simple date picker with calendar dropdown. Uses react-day-picker with Spanish locale, ISO date format (YYYY-MM-DD), clear button, and portal rendering.",
        category: "Input",
        dependencies: ["react-day-picker", "date-fns", "@mui/material"],
        propsInterface: `interface BiaDatePickerSimpleProps {
  label?: string;
  value?: string; // ISO format YYYY-MM-DD
  onDateChange?: (date: string) => void;
  required?: boolean;
  disabled?: boolean;
  className?: string;
}`,
        usage: `const [date, setDate] = useState('');

<BiaDatePickerSimple
  label="Fecha de inicio"
  value={date}
  onDateChange={setDate}
  required
/>`,
    },
    {
        name: "BiaDropdown",
        folderName: "bia-dropdown",
        fileName: "BiaDropdown.tsx",
        scssFileName: "BiaDropdown.module.scss",
        description: 'Select dropdown supporting single and multiple selection, "Select All" option, searchable filtering, normalized value matching (accent-insensitive), portal rendering, and dynamic positioning.',
        category: "Input",
        dependencies: [],
        propsInterface: `interface DropdownOption {
  label: string;
  value: string;
  disabled?: boolean;
}

interface BiaDropdownProps {
  options: DropdownOption[];
  value: string[] | string;
  onChange: (value: string[] | string) => void;
  multiple?: boolean;
  placeholder: string;
  selectAllLabel?: string;
  searchable?: boolean;
  className?: string;
  icon?: string;
  minWidthMenu?: string;
  widthInput?: string;
  label?: string;
  required?: boolean;
  disabled?: boolean;
}`,
        usage: `// Single selection
const [value, setValue] = useState('');
<BiaDropdown
  options={[
    { label: 'Opción 1', value: 'opt1' },
    { label: 'Opción 2', value: 'opt2' },
  ]}
  value={value}
  onChange={(v) => setValue(v as string)}
  placeholder="Seleccione una opción"
  label="Categoría"
  required
/>

// Multiple selection with search
const [values, setValues] = useState<string[]>([]);
<BiaDropdown
  options={options}
  value={values}
  onChange={(v) => setValues(v as string[])}
  multiple
  searchable
  placeholder="Seleccione opciones"
  selectAllLabel="Todas"
/>`,
    },
    {
        name: "BiaIcon",
        folderName: "bia-icon",
        fileName: "bia-icon.tsx",
        scssFileName: "bia-icon.module.scss",
        description: "Icon component using FontAwesome Pro icons (regular and solid variants). Supports dynamic color and size. Renders FontAwesomeIcon with the specified icon name and type.",
        category: "Display",
        dependencies: [
            "@fortawesome/react-fontawesome",
            "@fortawesome/fontawesome-svg-core",
            "@fortawesome/pro-regular-svg-icons",
            "@fortawesome/pro-solid-svg-icons",
        ],
        propsInterface: `interface IconProps {
  id?: string;
  iconName: string; // FontAwesome icon name, e.g. 'faSignOutAlt', 'faHome'
  iconType: 'regular' | 'solid';
  color?: string; // CSS color value, default '#08080a'
  size?: string; // CSS font-size value, default '1em'
  className?: string;
}`,
        usage: `<BiaIcon iconName="faHome" iconType="solid" size="24px" color="#472bef" />
<BiaIcon iconName="faUser" iconType="regular" size="16px" />
<BiaIcon iconName="faChevronDown" iconType="solid" size="12px" color="#6d7193" />`,
    },
    {
        name: "BiaImage",
        folderName: "bia-image",
        fileName: "BiaImage.tsx",
        scssFileName: "BiaImage.module.scss",
        description: "Lazy-loaded image component using react-lazy-load-image-component. Supports blur, opacity, and black-and-white loading effects, placeholder images, and an optional loading spinner.",
        category: "Display",
        dependencies: ["react-lazy-load-image-component"],
        propsInterface: `interface BiaImageProps extends Omit<LazyLoadImageProps, 'src' | 'alt'> {
  src: string;
  alt: string;
  width?: string | number;
  height?: string | number;
  className?: string;
  effect?: 'blur' | 'black-and-white' | 'opacity';
  placeholderSrc?: string;
  showLoading?: boolean;
}`,
        usage: `<BiaImage
  src="/path/to/image.jpg"
  alt="Descripción de la imagen"
  width={300}
  height={200}
  effect="blur"
/>`,
    },
    {
        name: "BiaLoading",
        folderName: "bia-loading",
        fileName: "Loading.tsx",
        scssFileName: "Loading.module.scss",
        description: "Loading overlay component with fullscreen and section variants. Shows an animated GIF loader with an optional custom message. Fullscreen variant covers the entire viewport; section variant covers only its parent container.",
        category: "Feedback",
        dependencies: [],
        propsInterface: `interface BiaLoaderProps extends React.HTMLAttributes<HTMLDivElement> {
  message?: string;
  color?: 'inverse' | 'accent';
  variant?: 'fullscreen' | 'section';
}`,
        usage: `// Fullscreen loading
{isLoading && <BiaLoading message="Cargando datos..." />}

// Section loading (inside a container)
<div style={{ position: 'relative', height: 400 }}>
  {isSectionLoading && <BiaLoading variant="section" message="Procesando..." />}
  <p>Contenido de la sección</p>
</div>`,
    },
    {
        name: "BiaModal",
        folderName: "bia-modal",
        fileName: "BiaModal.tsx",
        scssFileName: "BiaModal.module.scss",
        description: "Modal dialog component. Wrapper around MUI Modal with custom styles, title with icon, close button (X), footer actions area, backdrop click control, and fade animation.",
        category: "Overlay",
        dependencies: ["@mui/material"],
        propsInterface: `interface BiaModalProps extends Omit<ModalProps, 'children'> {
  open: boolean;
  onClose: () => void;
  title?: string;
  titleIcon?: React.ReactNode;
  children: React.ReactNode;
  width?: string; // default '600px'
  maxHeight?: string; // default '90vh'
  showCloseButton?: boolean; // default true
  closeOnBackdropClick?: boolean; // default true
  className?: string;
  contentClassName?: string;
  footerActions?: React.ReactNode[];
  footerClassName?: string;
}`,
        usage: `const [open, setOpen] = useState(false);

<BiaModal
  open={open}
  onClose={() => setOpen(false)}
  title="Confirmar acción"
  width="500px"
  footerActions={[
    <BiaButton variant="outlined" onClick={() => setOpen(false)}>Cancelar</BiaButton>,
    <BiaButton variant="contained" onClick={handleConfirm}>Confirmar</BiaButton>,
  ]}
>
  <p>¿Estás seguro de que deseas continuar?</p>
</BiaModal>`,
    },
    {
        name: "BiaSnackbar",
        folderName: "bia-snackbar",
        fileName: "BiaSnackbar.tsx",
        scssFileName: "BiaSnackbar.module.scss",
        description: "Toast notification component. Wrapper around MUI Snackbar + Alert with severity levels, auto-hide, slide animation, custom positioning, and portal rendering.",
        category: "Feedback",
        dependencies: ["@mui/material"],
        propsInterface: `interface BiaSnackbarProps extends Omit<SnackbarProps, 'children'> {
  open: boolean;
  onClose?: (event: React.SyntheticEvent | Event, reason?: string) => void;
  title?: string;
  message?: string;
  severity?: 'error' | 'info' | 'success' | 'warning'; // default 'info'
  autoHideDuration?: number; // default 6000
  anchorOrigin?: { vertical: 'top' | 'bottom'; horizontal: 'left' | 'center' | 'right' };
  variant?: 'filled' | 'outlined' | 'standard'; // default 'filled'
  className?: string;
  children?: React.ReactNode;
}`,
        usage: `const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'info' as const });

<BiaSnackbar
  open={snackbar.open}
  onClose={() => setSnackbar(prev => ({ ...prev, open: false }))}
  title="Éxito"
  message="Operación realizada correctamente"
  severity="success"
  autoHideDuration={4000}
/>`,
    },
    {
        name: "BiaTag",
        folderName: "bia-tag",
        fileName: "BiaTag.tsx",
        scssFileName: "BiaTag.module.scss",
        description: "Tag/label component with predefined color variants: default, primary, secondary, success, error, warning, info, purple, and disabled.",
        category: "Display",
        dependencies: [],
        propsInterface: `interface BiaTagProps {
  label: string;
  color?: 'default' | 'primary' | 'secondary' | 'success' | 'error' | 'warning' | 'info' | 'purple' | 'disabled';
  className?: string;
}`,
        usage: `<BiaTag label="Activo" color="success" />
<BiaTag label="Pendiente" color="warning" />
<BiaTag label="Instalación" color="disabled" />
<BiaTag label="Normalización" color="purple" />`,
    },
    {
        name: "BiaTextField",
        folderName: "bia-text-field",
        fileName: "BiaTextField.tsx",
        scssFileName: "BiaTextField.module.scss",
        description: "Text input field with external label (above the input), clear icon button, and consistent styling. Wrapper around MUI TextField.",
        category: "Input",
        dependencies: ["@mui/material"],
        propsInterface: `interface BiaTextFieldProps extends Omit<TextFieldProps, 'variant' | 'label'> {
  variant?: 'filled' | 'outlined' | 'standard';
  className?: string;
  label?: string;
  required?: boolean;
  showClearIcon?: boolean;
  onClear?: () => void;
}`,
        usage: `const [email, setEmail] = useState('');

<BiaTextField
  label="Correo electrónico"
  value={email}
  onChange={(e) => setEmail(e.target.value)}
  required
  fullWidth
  showClearIcon
  onClear={() => setEmail('')}
/>`,
    },
    {
        name: "BiaTextarea",
        folderName: "bia-textarea",
        fileName: "BiaTextarea.tsx",
        scssFileName: "BiaTextarea.module.scss",
        description: "Multi-line text input with auto-resize. Uses MUI TextareaAutosize with external label, min/max rows, and consistent styling matching other Bia input components.",
        category: "Input",
        dependencies: ["@mui/material"],
        propsInterface: `interface BiaTextareaProps {
  label?: string;
  required?: boolean;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  placeholder?: string;
  disabled?: boolean;
  minRows?: number; // default 3
  maxRows?: number; // default 8
  className?: string;
}`,
        usage: `const [comments, setComments] = useState('');

<BiaTextarea
  label="Comentarios"
  value={comments}
  onChange={(e) => setComments(e.target.value)}
  placeholder="Escribe tus comentarios..."
  required
  minRows={4}
  maxRows={10}
/>`,
    },
    {
        name: "BiaTimePicker",
        folderName: "bia-time-picker",
        fileName: "BiaTimePicker.tsx",
        scssFileName: "BiaTimePicker.module.scss",
        description: "Time selection component. Wrapper around MUI TimePicker with 12h/24h format support, Spanish locale, clear button, and consistent styling.",
        category: "Input",
        dependencies: [
            "@mui/x-date-pickers",
            "@mui/x-date-pickers/AdapterDateFns",
            "date-fns",
            "@mui/material",
        ],
        propsInterface: `interface BiaTimePickerProps {
  label?: string;
  value?: string; // HH:mm or HH:mm:ss format
  onTimeChange?: (time: string) => void;
  required?: boolean;
  disabled?: boolean;
  className?: string;
  ampm?: boolean; // default false (24h)
}`,
        usage: `const [time, setTime] = useState('');

<BiaTimePicker
  label="Hora de inicio"
  value={time}
  onTimeChange={setTime}
  required
/>

<BiaTimePicker
  label="Hora (12h)"
  value={time}
  onTimeChange={setTime}
  ampm
/>`,
    },
    {
        name: "BiaVisualizer",
        folderName: "bia-visualizer",
        fileName: "BiaVisualizer.tsx",
        scssFileName: "BiaVisualizer.module.scss",
        description: "PDF viewer component using react-pdf. Supports zoom controls, page navigation, loading/error states, and PDF.js worker integration.",
        category: "Display",
        dependencies: ["react-pdf"],
        propsInterface: `interface BiaVisualizerProps {
  file: string | File | null;
  width?: number | string; // default '100%'
  height?: number | string;
  showControls?: boolean; // default true
  enableZoom?: boolean; // default true
  onLoadSuccess?: (pdf: PDFDocumentProxy) => void;
  onLoadError?: (error: Error) => void;
  className?: string;
}`,
        usage: `<BiaVisualizer
  file="https://example.com/document.pdf"
  width="100%"
  height="600px"
  showControls
  enableZoom
  onLoadSuccess={(pdf) => console.log('Pages:', pdf.numPages)}
/>`,
    },
];
//# sourceMappingURL=metadata.js.map