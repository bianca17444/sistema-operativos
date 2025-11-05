// Content data for each page
const contentData = {
    'firmware': {
        icon: '💾',
        title: 'Firmware',
        content: `
            <div class="content-card">
                <h2>¿Qué es el firmware?</h2>
                <ul>
                    <li>Es un programa especial que está dentro del hardware (la parte física de un aparato electrónico).</li>
                    <li>Se encarga de hacer funcionar el dispositivo desde que se enciende.</li>
                    <li>Está guardado en una memoria que no se borra al apagar (como ROM o memoria flash).</li>
                    <li>Es como el manual de instrucciones interno del aparato.</li>
                </ul>
            </div>

            <div class="content-card">
                <h2>¿Para qué sirve el firmware?</h2>
                <ul>
                    <li>Da las órdenes básicas para que el aparato funcione.</li>
                    <li>Controla botones, pantallas, motores, luces, sonido, sensores, etc.</li>
                    <li>Hace posible que el hardware se comunique con el software.</li>
                    <li>Permite que el dispositivo se use incluso sin sistema operativo (en algunos casos).</li>
                </ul>
            </div>

            <div class="content-card">
                <h2>Ventajas del firmware</h2>
                <ul>
                    <li>Hace funcionar el hardware correctamente.</li>
                    <li>Permite usar el dispositivo apenas se enciende.</li>
                    <li>Puede mejorar con actualizaciones.</li>
                    <li>Ayuda al sistema operativo a controlar el hardware.</li>
                    <li>En muchos casos, aumenta la vida útil del equipo.</li>
                </ul>
            </div>
        `
    },
    'tipos-firmware': {
        icon: '📱',
        title: 'Tipos de Firmware',
        content: `
            <div class="content-card">
                <h2>1. Electrodomésticos</h2>
                <p>Cada vez más electrodomésticos usan firmware para automatizar funciones y mejorar la eficiencia energética:</p>
                <ul>
                    <li><strong>Lavadoras:</strong> Controlan ciclos, temperatura del agua y sensores</li>
                    <li><strong>Microondas:</strong> Gestionan potencia, tiempo de cocción y funciones preprogramadas</li>
                    <li><strong>Refrigeradores:</strong> Regulan temperatura, sensores de apertura y alarmas</li>
                    <li><strong>Aires acondicionados:</strong> Automatizan temperatura y modos de ventilación</li>
                </ul>
            </div>

            <div class="content-card">
                <h2>2. Aparatos Inteligentes (IoT)</h2>
                <p>Los dispositivos inteligentes usan firmware para conectarse a internet:</p>
                <ul>
                    <li><strong>Smart TVs:</strong> Administran reproducción multimedia y apps</li>
                    <li><strong>Asistentes virtuales:</strong> Procesan comandos de voz</li>
                    <li><strong>Bombillas inteligentes:</strong> Cambian color e intensidad</li>
                    <li><strong>Cámaras de seguridad:</strong> Graban video y detectan movimiento</li>
                </ul>
            </div>

            <div class="content-card">
                <h2>3. Componentes de PC</h2>
                <ul>
                    <li><strong>BIOS/UEFI:</strong> Inicializan componentes al arrancar</li>
                    <li><strong>Tarjetas gráficas:</strong> Controlan procesamiento de imágenes</li>
                    <li><strong>Unidades SSD/HDD:</strong> Administran lectura y escritura de datos</li>
                    <li><strong>Placa base:</strong> Controla buses de datos y periféricos</li>
                </ul>
            </div>
        `
    },
    'particiones': {
        icon: '💿',
        title: 'Partición de Disco',
        content: `
            <div class="content-card">
                <h2>¿Qué es una partición de disco?</h2>
                <p>Una partición es una división lógica del espacio de almacenamiento de un disco duro o SSD. Cada partición funciona como si fuera un disco independiente.</p>
            </div>

            <div class="content-card">
                <h2>¿Para qué sirve particionar?</h2>
                <ul>
                    <li><strong>Organización:</strong> Separar el sistema operativo de los datos personales</li>
                    <li><strong>Múltiples SO:</strong> Instalar Windows y Linux en el mismo disco</li>
                    <li><strong>Seguridad:</strong> Aislar datos importantes</li>
                    <li><strong>Rendimiento:</strong> Mejorar velocidad de acceso a datos</li>
                    <li><strong>Respaldo:</strong> Facilitar copias de seguridad</li>
                </ul>
            </div>

            <div class="content-card">
                <h2>MBR vs GPT</h2>
                <h3>MBR (Master Boot Record)</h3>
                <ul>
                    <li>Máximo de 4 particiones primarias</li>
                    <li>Hasta 2 TB de tamaño máximo</li>
                    <li>Compatible con BIOS y sistemas antiguos</li>
                    <li>Sin verificación de errores</li>
                </ul>
                
                <h3>GPT (GUID Partition Table)</h3>
                <ul>
                    <li>Permite hasta 128 particiones</li>
                    <li>Puede superar los 2 TB</li>
                    <li>Necesita UEFI para el arranque</li>
                    <li>Utiliza CRC32 para verificación</li>
                    <li>Más moderno y recomendado</li>
                </ul>
            </div>

            <div class="content-card">
                <h2>Programas para particionar</h2>
                <ul>
                    <li><strong>GParted:</strong> Gratuito y potente para Linux</li>
                    <li><strong>MiniTool Partition Wizard:</strong> Fácil de usar para Windows</li>
                    <li><strong>EaseUS Partition Master:</strong> Interfaz intuitiva</li>
                    <li><strong>AOMEI Partition Assistant:</strong> Soporta GPT y MBR</li>
                    <li><strong>Administrador de discos (Windows):</strong> Herramienta nativa</li>
                </ul>
            </div>
        `
    },
    'formatos': {
        icon: '📁',
        title: 'Formatos de Archivos',
        content: `
            <div class="content-card">
                <h2>Formatos de Sistemas de Archivos</h2>
                
                <h3>FAT32 (File Allocation Table 32)</h3>
                <ul>
                    <li>Compatible con casi todos los dispositivos</li>
                    <li>No admite archivos mayores a 4 GB</li>
                    <li>Ideal para USB y tarjetas SD</li>
                </ul>
                
                <h3>exFAT (Extended FAT)</h3>
                <ul>
                    <li>Evolución de FAT32</li>
                    <li>Soporta archivos muy grandes (sin límite práctico)</li>
                    <li>Compatible con Windows, macOS y Linux</li>
                </ul>
                
                <h3>NTFS (New Technology File System)</h3>
                <ul>
                    <li>Sistema nativo de Windows</li>
                    <li>Funciones avanzadas de seguridad y permisos</li>
                    <li>Soporta compresión y cifrado</li>
                    <li>Ideal para discos internos en Windows</li>
                </ul>
            </div>

            <div class="content-card">
                <h2>Formatos de Archivos Linux y Mac</h2>
                
                <h3>EXT4 (Fourth Extended Filesystem)</h3>
                <ul>
                    <li>Sistema más utilizado por Linux</li>
                    <li>Muy rápido y confiable</li>
                    <li>Soporta archivos hasta 16 TB</li>
                    <li>Journaling para prevenir pérdida de datos</li>
                </ul>
                
                <h3>APFS (Apple File System)</h3>
                <ul>
                    <li>Sistema moderno de Apple (desde 2017)</li>
                    <li>Diseñado para discos SSD</li>
                    <li>Cifrado integrado</li>
                    <li>Snapshots para copias instantáneas</li>
                </ul>
            </div>

            <div class="content-card">
                <h2>Otros Formatos Importantes</h2>
                
                <h3>HFS+ (Mac OS Extended)</h3>
                <p>Sistema antiguo de macOS, reemplazado por APFS.</p>
                
                <h3>Btrfs (B-tree File System)</h3>
                <p>Sistema avanzado para Linux con snapshots y compresión.</p>
                
                <h3>ZFS (Zettabyte File System)</h3>
                <p>Sistema robusto para servidores con protección de datos.</p>
            </div>
        `
    },
    'interfaz': {
        icon: '🖥️',
        title: 'Interfaz de Usuario',
        content: `
            <div class="content-card">
                <h2>¿Qué es la Interfaz de Usuario?</h2>
                <p>La interfaz de usuario (UI) es el medio por el cual el usuario interactúa con el sistema operativo. Es el "puente" entre el usuario y la computadora.</p>
            </div>

            <div class="content-card">
                <h2>Tipos de Interfaces</h2>
                
                <h3>CLI (Command Line Interface) - Línea de Comandos</h3>
                <ul>
                    <li>Basada en texto</li>
                    <li>Requiere conocer comandos específicos</li>
                    <li>Muy potente y eficiente</li>
                    <li>Ejemplos: Terminal de Linux, CMD de Windows, PowerShell</li>
                    <li>Usada por programadores y administradores de sistemas</li>
                </ul>
                
                <h3>GUI (Graphical User Interface) - Interfaz Gráfica</h3>
                <ul>
                    <li>Basada en elementos visuales (ventanas, iconos, menús)</li>
                    <li>Usa mouse y teclado</li>
                    <li>Fácil e intuitiva para usuarios comunes</li>
                    <li>Ejemplos: Windows, macOS, Ubuntu Desktop</li>
                    <li>Usa el concepto WIMP (Windows, Icons, Menus, Pointer)</li>
                </ul>
            </div>

            <div class="content-card">
                <h2>Componentes de una GUI</h2>
                <ul>
                    <li><strong>Escritorio:</strong> Área principal de trabajo</li>
                    <li><strong>Ventanas:</strong> Contenedores de aplicaciones</li>
                    <li><strong>Iconos:</strong> Representaciones visuales de archivos y programas</li>
                    <li><strong>Menús:</strong> Listas de opciones y comandos</li>
                    <li><strong>Barra de tareas:</strong> Acceso rápido a programas</li>
                    <li><strong>Puntero:</strong> Cursor del mouse</li>
                </ul>
            </div>

            <div class="content-card">
                <h2>Interfaces Modernas</h2>
                
                <h3>TUI (Touch User Interface)</h3>
                <p>Interfaz táctil para smartphones y tablets.</p>
                
                <h3>VUI (Voice User Interface)</h3>
                <p>Interfaz por voz (Siri, Alexa, Google Assistant).</p>
                
                <h3>Gestos</h3>
                <p>Interacción mediante movimientos (pinch, swipe, etc.).</p>
            </div>
        `
    },
    'servicios': {
        icon: '⚙️',
        title: 'Servicios del SO',
        content: `
            <div class="content-card">
                <h2>¿Qué son los servicios del Sistema Operativo?</h2>
                <p>Son funciones que el SO proporciona tanto a los usuarios como a los programas para que el sistema informático funcione de manera eficiente, segura y organizada.</p>
            </div>

            <div class="content-card">
                <h2>Principales servicios</h2>
                
                <h3>1. Gestión de Procesos</h3>
                <p>Crea, ejecuta, detiene y finaliza procesos. Permite la multitarea y controla qué proceso usa la CPU.</p>
                
                <h3>2. Gestión de Memoria</h3>
                <p>Asigna espacio en memoria a los procesos y controla qué partes están libres u ocupadas. Implementa memoria virtual.</p>
                
                <h3>3. Gestión del Sistema de Archivos</h3>
                <p>Permite crear, leer, escribir y eliminar archivos. Organiza archivos en carpetas y mantiene permisos.</p>
                
                <h3>4. Gestión de Dispositivos (I/O)</h3>
                <p>Controla el uso de dispositivos como teclado, mouse, impresora, disco, pantalla, etc. Usa drivers para comunicarse.</p>
                
                <h3>5. Seguridad y Protección</h3>
                <p>Controla el acceso a los recursos del sistema, autentica usuarios y protege los datos mediante permisos y cifrado.</p>
                
                <h3>6. Interfaz con el Usuario</h3>
                <p>Proporciona la interfaz gráfica (GUI) o la línea de comandos (CLI) para que el usuario interactúe con el sistema.</p>
            </div>

            <div class="content-card">
                <h2>Servicios Adicionales</h2>
                <ul>
                    <li><strong>Comunicación de red:</strong> Conecta el sistema a redes e internet</li>
                    <li><strong>Detección de errores:</strong> Monitorea fallos de hardware y software</li>
                    <li><strong>Contabilidad:</strong> Registra uso de recursos</li>
                    <li><strong>Protección:</strong> Aísla procesos para evitar interferencias</li>
                </ul>
            </div>
        `
    },
    'procesos': {
        icon: '🔄',
        title: 'Gestión de Procesos',
        content: `
            <div class="content-card">
                <h2>¿Qué es un proceso?</h2>
                <p>Un proceso es un programa en ejecución. Incluye código del programa, datos que usa, contador de programa (PC) y memoria asignada. Es la unidad básica de trabajo en un SO.</p>
            </div>

            <div class="content-card">
                <h2>Estados de un proceso</h2>
                <ul>
                    <li><strong>Nuevo:</strong> El proceso se crea y el SO prepara sus recursos</li>
                    <li><strong>Listo:</strong> El proceso está en memoria esperando turno para usar la CPU</li>
                    <li><strong>Ejecutando:</strong> El proceso está siendo ejecutado en la CPU</li>
                    <li><strong>Bloqueado (Esperando):</strong> El proceso espera un evento externo (E/S) para continuar</li>
                    <li><strong>Terminado:</strong> El proceso completó su ejecución y libera recursos</li>
                </ul>
            </div>

            <div class="content-card">
                <h2>Componentes de un proceso</h2>
                <ul>
                    <li><strong>PID:</strong> Identificador único del proceso</li>
                    <li><strong>Estado:</strong> Nuevo, listo, ejecutando, etc.</li>
                    <li><strong>Contador de programa:</strong> Dirección de la siguiente instrucción</li>
                    <li><strong>Registros CPU:</strong> Valores temporales</li>
                    <li><strong>Espacio de memoria:</strong> Código, datos, pila (stack)</li>
                    <li><strong>Lista de archivos abiertos:</strong> Recursos que usa</li>
                </ul>
            </div>

            <div class="content-card">
                <h2>Algoritmos de planificación de CPU</h2>
                
                <h3>FIFO (First In, First Out)</h3>
                <p>Los procesos se atienden en el orden en que llegan. Simple pero puede causar esperas largas.</p>
                
                <h3>SJF (Shortest Job First)</h3>
                <p>Se ejecuta primero el proceso más corto. Minimiza tiempo de espera promedio.</p>
                
                <h3>Round Robin</h3>
                <p>Se asigna a cada proceso un tiempo (quantum). Si no termina, se pasa al siguiente. Justo para todos.</p>
                
                <h3>Prioridades</h3>
                <p>Cada proceso tiene una prioridad. Se ejecuta el de mayor prioridad. Puede haber inanición.</p>
                
                <h3>Multinivel</h3>
                <p>Varias colas con diferentes prioridades y algoritmos.</p>
            </div>
        `
    },
    'memoria': {
        icon: '🧠',
        title: 'Gestión de Memoria',
        content: `
            <div class="content-card">
                <h2>¿Qué es la Gestión de Memoria?</h2>
                <p>Es el proceso mediante el cual el sistema operativo administra la memoria RAM disponible, asignándola a procesos, liberándola cuando no se usa y optimizando su uso.</p>
            </div>

            <div class="content-card">
                <h2>Jerarquía de Memoria</h2>
                <ul>
                    <li><strong>Registros CPU:</strong> Memoria más rápida (nanosegundos)</li>
                    <li><strong>Caché L1, L2, L3:</strong> Memoria ultrarrápida cerca del procesador</li>
                    <li><strong>Memoria RAM:</strong> Memoria principal del sistema (volátil)</li>
                    <li><strong>Disco duro/SSD:</strong> Almacenamiento permanente (más lento)</li>
                </ul>
            </div>

            <div class="content-card">
                <h2>Tipos de Memoria</h2>
                
                <h3>Memoria RAM (Random Access Memory)</h3>
                <ul>
                    <li>Memoria principal del sistema</li>
                    <li>Es volátil (se borra al apagar)</li>
                    <li>Almacena temporalmente los datos en uso</li>
                    <li>Acceso muy rápido</li>
                </ul>
                
                <h3>Memoria Caché</h3>
                <ul>
                    <li>Memoria ultrarrápida entre el procesador y la RAM</li>
                    <li>Guarda datos usados frecuentemente</li>
                    <li>Niveles: L1 (más rápida), L2, L3</li>
                </ul>
                
                <h3>Memoria Virtual</h3>
                <ul>
                    <li>Usa parte del disco duro como si fuera RAM</li>
                    <li>Se activa cuando se llena la memoria física</li>
                    <li>Permite ejecutar más programas</li>
                    <li>Más lenta que la RAM real</li>
                </ul>
            </div>

            <div class="content-card">
                <h2>Técnicas de Gestión de Memoria</h2>
                
                <h3>Paginación</h3>
                <p>Divide la memoria en bloques de tamaño fijo (páginas). Facilita la gestión y evita fragmentación externa.</p>
                
                <h3>Segmentación</h3>
                <p>Divide la memoria en segmentos de tamaño variable según las necesidades lógicas del programa.</p>
                
                <h3>Swapping</h3>
                <p>Mueve procesos completos entre RAM y disco para liberar memoria.</p>
                
                <h3>Particionamiento</h3>
                <p>Divide la memoria en particiones fijas o dinámicas para asignar a procesos.</p>
            </div>

            <div class="content-card">
                <h2>IPC: Comunicación entre Procesos</h2>
                <p>Es el conjunto de herramientas que brinda el SO para que los procesos puedan intercambiar información:</p>
                <ul>
                    <li><strong>Pipes (Tuberías):</strong> Flujo de datos entre procesos</li>
                    <li><strong>Memoria compartida:</strong> Zona de memoria accesible por varios procesos</li>
                    <li><strong>Semáforos:</strong> Controlan el acceso a recursos compartidos</li>
                    <li><strong>Señales:</strong> Notificaciones entre procesos</li>
                    <li><strong>Sockets:</strong> Comunicación en red</li>
                </ul>
            </div>
        `
    },
    'ipc': {
        icon: '💬',
        title: 'IPC - Comunicación entre Procesos',
        content: `
            <div class="content-card">
                <h2>¿Qué es IPC?</h2>
                <p>IPC (Inter-Process Communication) es el conjunto de mecanismos que proporciona el sistema operativo para que los procesos puedan intercambiar información y sincronizar sus acciones. Permite la cooperación entre procesos.</p>
            </div>

            <div class="content-card">
                <h2>¿Por qué es importante?</h2>
                <ul>
                    <li><strong>Compartir información:</strong> Procesos pueden intercambiar datos</li>
                    <li><strong>Aceleración computacional:</strong> Dividir tareas entre múltiples procesos</li>
                    <li><strong>Modularidad:</strong> Dividir funciones del sistema en procesos separados</li>
                    <li><strong>Sincronización:</strong> Coordinar la ejecución de procesos</li>
                </ul>
            </div>

            <div class="content-card">
                <h2>Métodos principales de IPC</h2>
                
                <h3>1. Pipes (Tuberías)</h3>
                <ul>
                    <li>Transmiten datos en forma de flujo de un proceso a otro</li>
                    <li>Comunicación unidireccional</li>
                    <li>Ejemplo: <code>comando1 | comando2</code> en terminal</li>
                </ul>
                
                <h3>2. Named Pipes (FIFO)</h3>
                <ul>
                    <li>Similar a pipes pero con nombre en el sistema de archivos</li>
                    <li>Permiten comunicación entre procesos no relacionados</li>
                </ul>
                
                <h3>3. Memoria Compartida</h3>
                <ul>
                    <li>Varios procesos acceden a la misma zona de memoria</li>
                    <li>Método más rápido de IPC</li>
                    <li>Requiere sincronización para evitar conflictos</li>
                </ul>
                
                <h3>4. Semáforos</h3>
                <ul>
                    <li>Controlan el acceso a recursos compartidos</li>
                    <li>Previenen condiciones de carrera</li>
                    <li>Sincronización entre procesos</li>
                </ul>
                
                <h3>5. Colas de Mensajes</h3>
                <ul>
                    <li>Permiten enviar mensajes estructurados</li>
                    <li>Comunicación asíncrona</li>
                    <li>Los mensajes se almacenan hasta ser leídos</li>
                </ul>
                
                <h3>6. Señales</h3>
                <ul>
                    <li>Notificaciones simples entre procesos</li>
                    <li>Usadas para eventos como terminación o interrupción</li>
                    <li>Ejemplo: SIGKILL, SIGTERM</li>
                </ul>
                
                <h3>7. Sockets</h3>
                <ul>
                    <li>Permiten comunicación entre procesos en diferentes máquinas</li>
                    <li>Base de la comunicación en red</li>
                    <li>TCP/IP, UDP</li>
                </ul>
            </div>

            <div class="content-card">
                <h2>Sincronización</h2>
                <p>Los mecanismos de IPC deben resolver problemas de sincronización:</p>
                <ul>
                    <li><strong>Sección crítica:</strong> Código que accede a recursos compartidos</li>
                    <li><strong>Exclusión mutua:</strong> Solo un proceso a la vez en la sección crítica</li>
                    <li><strong>Deadlock:</strong> Procesos esperando indefinidamente por recursos</li>
                    <li><strong>Inanición:</strong> Proceso nunca obtiene acceso al recurso</li>
                </ul>
            </div>
        `
    },
    'bios-uefi': {
        icon: '🔌',
        title: 'BIOS y UEFI',
        content: `
            <div class="content-card">
                <h2>¿Qué es el BIOS?</h2>
                <p><strong>BIOS (Basic Input/Output System)</strong> es el firmware que inicia el hardware de la computadora antes de cargar el sistema operativo. Es el primer programa que se ejecuta al encender la PC.</p>
            </div>

            <div class="content-card">
                <h2>Funciones del BIOS</h2>
                <ul>
                    <li><strong>POST (Power-On Self-Test):</strong> Verifica que el hardware funcione correctamente</li>
                    <li><strong>Inicialización de hardware:</strong> Prepara CPU, RAM, disco duro, teclado, etc.</li>
                    <li><strong>Búsqueda del bootloader:</strong> Busca el programa de arranque del SO</li>
                    <li><strong>Configuración básica:</strong> Permite cambiar configuraciones del hardware</li>
                    <li><strong>Gestión de dispositivos:</strong> Proporciona funciones básicas de I/O</li>
                </ul>
            </div>

            <div class="content-card">
                <h2>Proceso de arranque con BIOS</h2>
                <ol style="list-style-position: inside;">
                    <li>Se enciende la computadora</li>
                    <li>BIOS ejecuta POST</li>
                    <li>BIOS lee el MBR (Master Boot Record) del disco</li>
                    <li>MBR carga el bootloader</li>
                    <li>Bootloader carga el sistema operativo</li>
                </ol>
            </div>

            <div class="content-card">
                <h2>¿Qué es UEFI?</h2>
                <p><strong>UEFI (Unified Extensible Firmware Interface)</strong> es el sucesor moderno del BIOS. Ofrece más características, mejor rendimiento y mayor seguridad.</p>
            </div>

            <div class="content-card">
                <h2>BIOS vs UEFI - Comparación</h2>
                
                <h3>BIOS (Legacy)</h3>
                <ul>
                    <li>Interfaz de texto limitada</li>
                    <li>Solo soporta discos MBR (hasta 2 TB)</li>
                    <li>Modo de 16 bits</li>
                    <li>Arranque más lento</li>
                    <li>Menos seguro (sin Secure Boot)</li>
                    <li>Limitado a 4 particiones primarias</li>
                </ul>
                
                <h3>UEFI</h3>
                <ul>
                    <li>Interfaz gráfica moderna con mouse</li>
                    <li>Soporta GPT (discos de más de 2 TB)</li>
                    <li>Modo de 32 o 64 bits</li>
                    <li>Arranque más rápido</li>
                    <li>Secure Boot para mayor seguridad</li>
                    <li>Hasta 128 particiones</li>
                    <li>Drivers y aplicaciones pre-OS</li>
                    <li>Networking y diagnósticos avanzados</li>
                </ul>
            </div>

            <div class="content-card">
                <h2>Secure Boot</h2>
                <p>Función de UEFI que verifica que el bootloader esté firmado digitalmente antes de ejecutarlo. Previene el arranque de malware y sistemas no autorizados.</p>
            </div>

            <div class="content-card">
                <h2>¿Cómo acceder al BIOS/UEFI?</h2>
                <p>Al encender la PC, presiona una tecla específica (varía según fabricante):</p>
                <ul>
                    <li><strong>DEL o F2:</strong> Más común en PCs de escritorio</li>
                    <li><strong>F10:</strong> HP</li>
                    <li><strong>F12:</strong> Dell</li>
                    <li><strong>ESC:</strong> Algunos portátiles</li>
                </ul>
            </div>
        `
    },
    'tipos-so': {
        icon: '🖧',
        title: 'Tipos de Sistemas Operativos',
        content: `
            <div class="content-card">
                <h2>Clasificación por Número de Usuarios</h2>
                
                <h3>Monousuario</h3>
                <ul>
                    <li>Solo un usuario a la vez</li>
                    <li>Ejemplos: MS-DOS, Windows 95/98</li>
                </ul>
                
                <h3>Multiusuario</h3>
                <ul>
                    <li>Varios usuarios simultáneos</li>
                    <li>Cada uno con su sesión y permisos</li>
                    <li>Ejemplos: Linux, Unix, Windows Server</li>
                </ul>
            </div>

            <div class="content-card">
                <h2>Clasificación por Número de Tareas</h2>
                
                <h3>Monotarea</h3>
                <ul>
                    <li>Ejecuta un programa a la vez</li>
                    <li>Ejemplos: MS-DOS</li>
                </ul>
                
                <h3>Multitarea</h3>
                <ul>
                    <li>Ejecuta múltiples programas simultáneamente</li>
                    <li>El SO alterna rápidamente entre procesos</li>
                    <li>Ejemplos: Windows, Linux, macOS</li>
                </ul>
            </div>

            <div class="content-card">
                <h2>Clasificación por Tiempo de Respuesta</h2>
                
                <h3>Tiempo Real</h3>
                <ul>
                    <li>Respuesta inmediata garantizada</li>
                    <li>Crítico para sistemas industriales, médicos, aeroespaciales</li>
                    <li>Ejemplos: VxWorks, QNX, RTOS</li>
                    <li>Tipos: Tiempo real duro (crítico) y blando (tolera retrasos mínimos)</li>
                </ul>
                
                <h3>Tiempo Compartido</h3>
                <ul>
                    <li>Divide el tiempo de CPU entre procesos</li>
                    <li>Da la ilusión de ejecución simultánea</li>
                    <li>Ejemplos: Unix, Linux, Windows</li>
                </ul>
            </div>

            <div class="content-card">
                <h2>Clasificación por Procesamiento</h2>
                
                <h3>Por Lotes (Batch)</h3>
                <ul>
                    <li>Procesa trabajos sin interacción del usuario</li>
                    <li>Usado en mainframes antiguos</li>
                    <li>Aún se usa en procesamiento de datos masivos</li>
                </ul>
                
                <h3>Interactivos</h3>
                <ul>
                    <li>Usuario interactúa directamente</li>
                    <li>Respuesta inmediata a comandos</li>
                    <li>Ejemplos: Windows, macOS, Linux Desktop</li>
                </ul>
            </div>

            <div class="content-card">
                <h2>Clasificación por Plataforma</h2>
                
                <h3>SO de Escritorio</h3>
                <ul>
                    <li><strong>Windows:</strong> Más popular, orientado al usuario general</li>
                    <li><strong>macOS:</strong> Sistema de Apple, diseño elegante</li>
                    <li><strong>Linux:</strong> Código abierto, distribuciones variadas (Ubuntu, Fedora, Mint)</li>
                </ul>
                
                <h3>SO Móviles</h3>
                <ul>
                    <li><strong>Android:</strong> Basado en Linux, más usado mundialmente</li>
                    <li><strong>iOS:</strong> Sistema de Apple para iPhone/iPad</li>
                    <li><strong>HarmonyOS:</strong> Sistema de Huawei</li>
                </ul>
                
                <h3>SO de Servidores</h3>
                <ul>
                    <li><strong>Linux Server:</strong> Ubuntu Server, Red Hat, CentOS</li>
                    <li><strong>Windows Server:</strong> Para redes empresariales</li>
                    <li><strong>Unix:</strong> Solaris, AIX, HP-UX</li>
                </ul>
                
                <h3>SO Embebidos</h3>
                <ul>
                    <li>Para dispositivos específicos (lavadoras, routers, autos)</li>
                    <li>Ejemplos: Embedded Linux, FreeRTOS, ThreadX</li>
                </ul>
            </div>

            <div class="content-card">
                <h2>Sistemas Operativos Distribuidos</h2>
                <p>Coordinan múltiples computadoras para trabajar como un solo sistema:</p>
                <ul>
                    <li>Los recursos están distribuidos en red</li>
                    <li>Mayor disponibilidad y rendimiento</li>
                    <li>Ejemplos: Amoeba, Plan 9</li>
                </ul>
            </div>

            <div class="content-card">
                <h2>Sistemas Operativos en la Nube</h2>
                <p>Diseñados para ejecutarse en servidores remotos:</p>
                <ul>
                    <li><strong>Chrome OS:</strong> Basado en navegador web</li>
                    <li>Servicios como AWS, Azure usan Linux modificado</li>
                </ul>
            </div>
        `
    },
    'kernel': {
        icon: '🔧',
        title: 'Kernel',
        content: `
            <div class="content-card">
                <h2>¿Qué es el Kernel?</h2>
                <p>El kernel es el núcleo del sistema operativo, encargado de comunicar el hardware con el software y administrar recursos como memoria, procesos y dispositivos. Es la capa más cercana al hardware.</p>
            </div>

            <div class="content-card">
                <h2>¿Cómo funciona?</h2>
                <ul>
                    <li><strong>Gestión de procesos:</strong> Crea, programa y termina procesos</li>
                    <li><strong>Gestión de memoria:</strong> Asigna y libera memoria RAM</li>
                    <li><strong>Gestión de dispositivos:</strong> Controla hardware (teclado, disco, pantalla)</li>
                    <li><strong>Sistema de archivos:</strong> Organiza y accede a datos en disco</li>
                    <li><strong>Llamadas al sistema:</strong> Interfaz para que programas accedan al hardware</li>
                    <li><strong>Interrupciones:</strong> Maneja eventos de hardware</li>
                </ul>
            </div>

            <div class="content-card">
                <h2>Tipos de Kernel</h2>
                
                <h3>Monolítico</h3>
                <p><strong>Ejemplos:</strong> Linux, Unix, MS-DOS</p>
                <ul>
                    <li>Todo el sistema corre dentro del núcleo</li>
                    <li>Rápido y eficiente</li>
                    <li>Menos seguro (un error puede bloquear todo)</li>
                    <li>Difícil de mantener</li>
                </ul>
                
                <h3>Microkernel</h3>
                <p><strong>Ejemplos:</strong> Minix, QNX, Mach</p>
                <ul>
                    <li>Solo funciones básicas en el núcleo</li>
                    <li>Resto de servicios fuera del kernel</li>
                    <li>Más seguro y estable</li>
                    <li>Más lento debido a comunicación entre componentes</li>
                </ul>
                
                <h3>Híbrido</h3>
                <p><strong>Ejemplos:</strong> Windows NT, macOS (XNU)</p>
                <ul>
                    <li>Mezcla ambos tipos</li>
                    <li>Núcleo pequeño con algunos servicios integrados</li>
                    <li>Buen equilibrio entre velocidad y estabilidad</li>
                    <li>Usado en sistemas operativos comerciales</li>
                </ul>
            </div>

            <div class="content-card">
                <h2>Espacio de Usuario vs Espacio de Kernel</h2>
                
                <h3>Espacio de Kernel (Kernel Space)</h3>
                <p>Área protegida de memoria donde ejecuta el kernel. Acceso total al hardware.</p>
                
                <h3>Espacio de Usuario (User Space)</h3>
                <p>Área donde ejecutan las aplicaciones. Acceso limitado, deben pedir al kernel.</p>
            </div>
        `
    }
};

// Clock update function
function updateClock() {
    const now = new Date();
    const timeString = now.toLocaleTimeString('es-ES', { 
        hour: '2-digit', 
        minute: '2-digit',
        hour12: false 
    });
    const dateString = now.toLocaleDateString('es-ES', { 
        day: '2-digit',
        month: '2-digit',
        year: 'numeric'
    });
    
    const timeEl = document.querySelector('.time');
    const dateEl = document.querySelector('.date');
    
    if (timeEl) timeEl.textContent = timeString;
    if (dateEl) dateEl.textContent = dateString;
}

// Window state
let isMaximized = false;
let isMinimized = false;
let currentPage = '';

// Show window with content
function showWindow(page) {
    const window = document.getElementById('content-window');
    const content = document.getElementById('window-content');
    const titleText = document.querySelector('.window-title-text');
    const titleIcon = document.querySelector('.window-icon');
    const currentPageEl = document.querySelector('.current-page');
    
    const data = contentData[page];
    if (!data) return;
    
    currentPage = page;
    content.innerHTML = data.content;
    titleText.textContent = data.title;
    titleIcon.textContent = data.icon;
    currentPageEl.textContent = data.title;
    
    window.style.display = 'flex';
    window.classList.remove('minimized');
    isMinimized = false;
    isMaximized = false;
}

// Close window
function closeWindow() {
    const window = document.getElementById('content-window');
    window.style.display = 'none';
    isMaximized = false;
    isMinimized = false;
    window.classList.remove('maximized');
    currentPage = '';
    document.querySelector('.current-page').textContent = 'Escritorio';
}

// Minimize window
function minimizeWindow() {
    const window = document.getElementById('content-window');
    window.classList.add('minimized');
    isMinimized = true;
}

// Maximize/Restore window
function toggleMaximize() {
    const window = document.getElementById('content-window');
    isMaximized = !isMaximized;
    
    if (isMaximized) {
        window.classList.add('maximized');
    } else {
        window.classList.remove('maximized');
    }
}

// Modal functions
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'block';
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'none';
    }
}

// Event listeners
document.addEventListener('DOMContentLoaded', () => {
    // Update clock
    updateClock();
    setInterval(updateClock, 1000);
    
    // Desktop icons click
    document.querySelectorAll('.desktop-icon').forEach(icon => {
        icon.addEventListener('click', () => {
            const page = icon.dataset.page;
            showWindow(page);
        });
    });
    
    // Window controls
    document.querySelector('.close-btn').addEventListener('click', closeWindow);
    document.querySelector('.minimize-btn').addEventListener('click', minimizeWindow);
    document.querySelector('.maximize-btn').addEventListener('click', toggleMaximize);
    
    // Start button - go to desktop
    document.querySelector('.start-button').addEventListener('click', closeWindow);
    
    // System tray icons
    document.querySelectorAll('.tray-icon[data-modal]').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const modalId = e.currentTarget.dataset.modal;
            openModal(modalId);
        });
    });
    
    // Modal close buttons
    document.querySelectorAll('.modal-close').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const modalId = e.currentTarget.dataset.modal;
            closeModal(modalId);
        });
    });
    
    // Close modals when clicking outside
    document.querySelectorAll('.system-modal').forEach(modal => {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.style.display = 'none';
            }
        });
    });
    
    // Volume slider
    const volumeSlider = document.getElementById('volume-slider');
    const volumeValue = document.getElementById('volume-value');
    if (volumeSlider && volumeValue) {
        volumeSlider.addEventListener('input', (e) => {
            volumeValue.textContent = e.target.value + '%';
        });
    }
    
    // Power button
    document.querySelector('.power-button').addEventListener('click', () => {
        if (confirm('¿Desea apagar el sistema?')) {
            document.body.style.transition = 'opacity 0.5s ease';
            document.body.style.opacity = '0';
            setTimeout(() => {
                document.body.innerHTML = '<div style="display: flex; align-items: center; justify-content: center; height: 100vh; background: #000; color: #fff; font-family: monospace; font-size: 24px;">Sistema apagado</div>';
                document.body.style.opacity = '1';
            }, 500);
        }
    });
    
    // Restore minimized window when clicking on taskbar current page
    document.querySelector('.current-page').addEventListener('click', () => {
        if (currentPage && isMinimized) {
            const window = document.getElementById('content-window');
            window.classList.remove('minimized');
            isMinimized = false;
        }
    });
});