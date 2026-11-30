-- Figma/demo fixture only. Creates an isolated schema and never drops existing objects.
CREATE SCHEMA IF NOT EXISTS figma_catalog_demo;
CREATE TABLE IF NOT EXISTS figma_catalog_demo.categories (
  slug text PRIMARY KEY, name text NOT NULL
);
CREATE TABLE IF NOT EXISTS figma_catalog_demo.products (
  slug text PRIMARY KEY, name text NOT NULL, description text,
  category_slug text REFERENCES figma_catalog_demo.categories(slug), vendor text
);
CREATE TABLE IF NOT EXISTS figma_catalog_demo.product_images (
  product_slug text NOT NULL REFERENCES figma_catalog_demo.products(slug), image_filename text NOT NULL,
  is_primary boolean NOT NULL, sort_order integer NOT NULL DEFAULT 0,
  PRIMARY KEY (product_slug, image_filename)
);
CREATE TABLE IF NOT EXISTS figma_catalog_demo.kits (
  slug text PRIMARY KEY, name text NOT NULL, description text, image_filename text
);
CREATE TABLE IF NOT EXISTS figma_catalog_demo.kit_items (
  kit_slug text NOT NULL REFERENCES figma_catalog_demo.kits(slug),
  product_slug text NOT NULL REFERENCES figma_catalog_demo.products(slug),
  quantity integer NOT NULL CHECK (quantity > 0), PRIMARY KEY (kit_slug, product_slug)
);
CREATE TABLE IF NOT EXISTS figma_catalog_demo.example_units (
  product_slug text PRIMARY KEY REFERENCES figma_catalog_demo.products(slug),
  unit_label text NOT NULL, listed_in_catalog boolean NOT NULL
);
CREATE TABLE IF NOT EXISTS figma_catalog_demo.stock_item_examples (
  product_slug text NOT NULL REFERENCES figma_catalog_demo.products(slug), name text NOT NULL,
  listed_in_catalog boolean NOT NULL, PRIMARY KEY (product_slug, name)
);
INSERT INTO figma_catalog_demo.categories (slug, name) VALUES ('accesorios-de-camara', 'Accesorios de Cámara') ON CONFLICT DO NOTHING;
INSERT INTO figma_catalog_demo.categories (slug, name) VALUES ('accesorios-de-video', 'Accesorios de Video') ON CONFLICT DO NOTHING;
INSERT INTO figma_catalog_demo.categories (slug, name) VALUES ('camaras', 'Cámaras') ON CONFLICT DO NOTHING;
INSERT INTO figma_catalog_demo.categories (slug, name) VALUES ('foto', 'Foto') ON CONFLICT DO NOTHING;
INSERT INTO figma_catalog_demo.categories (slug, name) VALUES ('grabadoras-y-mezcladoras', 'Grabadoras y Mezcladoras') ON CONFLICT DO NOTHING;
INSERT INTO figma_catalog_demo.categories (slug, name) VALUES ('grip', 'Grip') ON CONFLICT DO NOTHING;
INSERT INTO figma_catalog_demo.categories (slug, name) VALUES ('interactividad', 'Interactividad') ON CONFLICT DO NOTHING;
INSERT INTO figma_catalog_demo.categories (slug, name) VALUES ('luces-y-accesorios', 'Luces y Accesorios') ON CONFLICT DO NOTHING;
INSERT INTO figma_catalog_demo.categories (slug, name) VALUES ('mojo', 'MOJO') ON CONFLICT DO NOTHING;
INSERT INTO figma_catalog_demo.categories (slug, name) VALUES ('medios-interactivos', 'Medios interactivos') ON CONFLICT DO NOTHING;
INSERT INTO figma_catalog_demo.categories (slug, name) VALUES ('microfonia-y-accesorios', 'Microfonía y Accesorios') ON CONFLICT DO NOTHING;
INSERT INTO figma_catalog_demo.categories (slug, name) VALUES ('tripodes', 'Trípodes') ON CONFLICT DO NOTHING;
INSERT INTO figma_catalog_demo.categories (slug, name) VALUES ('optica', 'Óptica') ON CONFLICT DO NOTHING;
INSERT INTO figma_catalog_demo.products (slug, name, description, category_slug, vendor) VALUES ('2-x-23-6-x-35-4-softbox', '2 x 23.6 x 35.4" Softbox', NULL, 'foto', NULL) ON CONFLICT DO NOTHING;
INSERT INTO figma_catalog_demo.products (slug, name, description, category_slug, vendor) VALUES ('40-black-and-silver-umbrella', '40" Black and Silver Umbrella', NULL, 'foto', 'GODOX') ON CONFLICT DO NOTHING;
INSERT INTO figma_catalog_demo.products (slug, name, description, category_slug, vendor) VALUES ('atomos-disco-duro-mastercaddy-4k', 'Atomos Disco duro Mastercaddy 4k', '''-Disco duro para Monitor Atomos de 512 GB
-Viene con un lector (aparte) para pasar información a la computadora', 'accesorios-de-camara', NULL) ON CONFLICT DO NOTHING;
INSERT INTO figma_catalog_demo.products (slug, name, description, category_slug, vendor) VALUES ('atomos-ninja-flame-7', 'Atomos Ninja Flame 7"', 'Monitor de grabación en cámara de 920 x 1200 que combina grabación 4K con un panel FRC de 10 bits que admite la visualización nativa de metraje HDR (log), así como la visualización de alto brillo de Rec.709. Utiliza una entrada HDMI para admitir señales de salida limpias a resoluciones de hasta UHD 4K, grabándolas en SSD de 2,5"con codecs Apple ProRes y Avid DNxHR de 10 bits, 4: 2: 2.', 'accesorios-de-camara', 'Atom') ON CONFLICT DO NOTHING;
INSERT INTO figma_catalog_demo.products (slug, name, description, category_slug, vendor) VALUES ('avenger-steel-baby-stand', 'Avenger Steel Baby Stand', 'Es un soporte para trabajo pesado con una capacidad de carga de 19.84 lb. Tiene una longitud cerrada de 49 "y pesa 19.8 lb. El soporte tiene un perno superior Baby de 5/8" y uno de altura ajustable pierna que compensa el terreno desigual.', 'grip', 'Avenger') ON CONFLICT DO NOTHING;
INSERT INTO figma_catalog_demo.products (slug, name, description, category_slug, vendor) VALUES ('avenger-steel-combo-stand', 'Avenger Steel Combo Stand', 'El stand tiene 3 bandas y 4 secciones con una altura máxima de 14.7 ''.', 'grip', 'Avenger') ON CONFLICT DO NOTHING;
INSERT INTO figma_catalog_demo.products (slug, name, description, category_slug, vendor) VALUES ('boya-lavalier', 'Boya lavalier', 'Omnidirectional Lavalier Microphone', 'mojo', 'Boya') ON CONFLICT DO NOTHING;
INSERT INTO figma_catalog_demo.products (slug, name, description, category_slug, vendor) VALUES ('fotometro-spectra', 'Fotómetro Spectra', 'Professional IV a digital exposure meter.', 'accesorios-de-video', NULL) ON CONFLICT DO NOTHING;
INSERT INTO figma_catalog_demo.products (slug, name, description, category_slug, vendor) VALUES ('godox-xt-16-wireless-power-control-flash-trigger-2-4g-transmitter-and-receiver', 'Godox XT-16 Wireless Power-Control Flash Trigger 2.4G (Transmitter and Receiver)', NULL, 'foto', NULL) ON CONFLICT DO NOTHING;
INSERT INTO figma_catalog_demo.products (slug, name, description, category_slug, vendor) VALUES ('grabadora-portatil-tascam-dr-05', 'Grabadora portátil Tascam DR-05', 'Incluye:
- Cable USB a mini-USB', 'grabadoras-y-mezcladoras', 'TASCAM') ON CONFLICT DO NOTHING;
INSERT INTO figma_catalog_demo.products (slug, name, description, category_slug, vendor) VALUES ('hensel-9900-soft-bag', 'Hensel 9900 Soft Bag', 'The Hensel 9900 Soft Bag (Black) is a lightweight nylon bag designed to carry a Hensel 22" white or silver beauty dish reflector. There is an internal pocket that can carry a 7.0" grid and grid holder.', 'foto', 'Hensel') ON CONFLICT DO NOTHING;
INSERT INTO figma_catalog_demo.products (slug, name, description, category_slug, vendor) VALUES ('ikan-f200', 'Ikan F200', 'La luz LED Fresnel 200 W de White Star WS-F200 de 6 ", tiene una salida  incandescente equivalente a 700W con un bajo consumo de 200W. Incluye: Bardoor y cable de poder.', 'luces-y-accesorios', 'IKAN') ON CONFLICT DO NOTHING;
INSERT INTO figma_catalog_demo.products (slug, name, description, category_slug, vendor) VALUES ('ikan-np-f750-l-series-compatible-battery-7-4v-5800-mah', 'ikan NP-F750 L-Series Compatible Battery (7.4V, 5800 mAh)', NULL, 'accesorios-de-video', NULL) ON CONFLICT DO NOTHING;
INSERT INTO figma_catalog_demo.products (slug, name, description, category_slug, vendor) VALUES ('ikan-stands', 'IKAN stands', NULL, 'luces-y-accesorios', NULL) ON CONFLICT DO NOTHING;
INSERT INTO figma_catalog_demo.products (slug, name, description, category_slug, vendor) VALUES ('insta360-x3-360-camera', 'Insta360 X3 360° Camera', 'camar mojo 360x', 'camaras', 'B&h') ON CONFLICT DO NOTHING;
INSERT INTO figma_catalog_demo.products (slug, name, description, category_slug, vendor) VALUES ('lume-cube', 'LUME CUBE', 'Periodismo mobil.
Incluye:
cable USB', 'mojo', 'Lume cube') ON CONFLICT DO NOTHING;
INSERT INTO figma_catalog_demo.products (slug, name, description, category_slug, vendor) VALUES ('luz-led-individual', 'Luz Led individual', NULL, 'luces-y-accesorios', 'Limo') ON CONFLICT DO NOTHING;
INSERT INTO figma_catalog_demo.products (slug, name, description, category_slug, vendor) VALUES ('oculus-quest', 'Oculus quest', 'Viene con:
- Visor Oculus quest.
- Protector de lente.
- 2 controles.
- 2 pilas.
- Cable usbc a usbc.
- Cargador 15w.
- Case.', 'interactividad', 'Oculus') ON CONFLICT DO NOTHING;
INSERT INTO figma_catalog_demo.products (slug, name, description, category_slug, vendor) VALUES ('onyx-half-x-1-bi-color-led-3-point-light', 'Onyx Half x 1 Bi-Color LED 3-Point Light', 'The Onyx Half x 1 Bi-Color LED Light from ikan is a 14.5 x 11 x 1.75" LED panel that allows you to select color temperatures from 3200 to 5600K, or anywhere in between, instead of attaching filters to match your light sources or environment. Light intensity is also variable from 10 to 99%, and both color and light intensity can be adjusted locally on the fixture or remotely via DMX and a console. You can also use the included wireless remote at distances up to 150''.', 'luces-y-accesorios', 'IKAN') ON CONFLICT DO NOTHING;
INSERT INTO figma_catalog_demo.products (slug, name, description, category_slug, vendor) VALUES ('samsung-galaxy-s21-5g', 'Samsung Galaxy S21 5G', 'Samsung Galaxy S21 Dual-SIM 128GB 5G, que cuenta con un sistema de cámara triple y una gran cantidad de tecnologías compatibles con IA de nivel profesional. Los teleobjetivos ultraancho de 12MP, ancho de 12MP y 64MP pueden capturar una amplia variedad de tipos de imágenes fijas, al tiempo que le permiten capturar videos de hasta 8K. Con soporte de video 8K, puede usar la función Captura de video 8K para extraer cuadros de alta resolución de 33MP desde dentro de los clips, para que pueda asegurarse de que nunca pierda la oportunidad de guardar y compartir momentos específicos.', 'medios-interactivos', 'Samsung') ON CONFLICT DO NOTHING;
INSERT INTO figma_catalog_demo.products (slug, name, description, category_slug, vendor) VALUES ('sk-400-ii-godox', 'SK 400 II GODOX', 'Con un número guía de 213, el SK400II Studio Strobe de Godox es una fuente de flash con equilibrio de luz diurna de 5600K que ofrece un núcleo sólido y funciones de conveniencia a un precio asequible. El cabezal presenta un tiempo de reciclaje de 0,4 a 3 segundos con duraciones de flash tan cortas como 1/2000 segundos. La potencia es variable de 1/16 a máxima potencia, ajustable en 40 pasos, mientras que la luz de modelado de 150 W tiene un modo proporcional para permitirle obtener una vista previa de sus efectos de iluminación y un modo de porcentaje que ajusta el brillo del 5 al 100%. Se accede a los ajustes a través de los botones del panel trasero y se muestran en la pantalla LCD de fácil lectura. Las opciones de activación incluyen cable de sincronización, botón de prueba y activación esclava. El SK400II tiene un sistema de radio X1 de 32 canales integrado, lo que hace posible el control de funciones inalámbricas con la compra por separado del transmisor XT16, FT16 o X1 TTL. El cabezal también tiene una función anti-flash previo que facilita el trabajo con cámaras de apuntar y disparar y otras cámaras que emplean flash previo. El SK400II pesa 4,6 libras, lo que fomenta el montaje de un kit con dos o más cabezales sin tener que cargar con un estuche pesado. El SK400II tiene un montaje de accesorios delantero Bowens, lo que le permite usar modificadores Godox, así como accesorios de los muchos fabricantes que usan este sistema. El cabezal tiene un soporte de montaje inclinable y funciona con una alimentación de red de 100 a 120 VCA.', 'foto', 'GODOX') ON CONFLICT DO NOTHING;
INSERT INTO figma_catalog_demo.products (slug, name, description, category_slug, vendor) VALUES ('sony-lavalier-uwp-d11', 'Sony Lavalier UWP-D11', 'Tienen pantallas LCD fáciles de leer, ancho de banda de RF amplio, alimentación y carga USB, escaneo de canales automático, sincronización infrarroja entre transmisor y receptor, entrada conmutable Mic/Line en el transmisor bodypack, un verdadero receptor de diversidad, sintonización sintetizada PLL, salida de auriculares en el receptor, controles de ganancia de salida en el receptor para optimizar el nivel de entrada en una cámara.', 'microfonia-y-accesorios', 'Sony') ON CONFLICT DO NOTHING;
INSERT INTO figma_catalog_demo.products (slug, name, description, category_slug, vendor) VALUES ('sony-lavalier-uwp-v1', 'Sony lavalier UWP-V1', 'Par disponible.', 'microfonia-y-accesorios', 'Sony') ON CONFLICT DO NOTHING;
INSERT INTO figma_catalog_demo.products (slug, name, description, category_slug, vendor) VALUES ('sony-pxw-z90v', 'Sony PXW-Z90V', 'Viene con: Plato, tapa de lente y handle. PXW-Z90V 4K HDR XDCAM de Sony ofrece capacidades de autoenfoque de detección de fase (AF) y HDR en un cuerpo compacto de estilo de palma. Adecuada para eventos corporativos, transmisión de noticias y producción de televisión, la videocámara PXW-Z90V presenta un sensor CMOS Exmor RS de 1 "con resolución UHD 4K (3840 x 2160), un zoom óptico Zeiss 12x, un visor OLED y una pantalla táctil de 3.5" Monitor LCD. Puede grabar 4K en XAVC Long a 4: 2: 0, HD en XAVC Long a 4: 2: 2 de 10 bits, así como MPEG HD a 4: 2: 2 (requiere una clave de licencia opcional). Las funciones S-Log3 / S-Gamut3 ofrecen a los usuarios control de imagen adicional.', 'camaras', NULL) ON CONFLICT DO NOTHING;
INSERT INTO figma_catalog_demo.products (slug, name, description, category_slug, vendor) VALUES ('sony-vpll-converter', 'Sony VPLL - Converter', NULL, 'optica', 'Sony') ON CONFLICT DO NOTHING;
INSERT INTO figma_catalog_demo.products (slug, name, description, category_slug, vendor) VALUES ('tascam-dr-40', 'Tascam DR-40', 'Con dos entradas XLR y phantom power.', 'grabadoras-y-mezcladoras', 'TASCAM') ON CONFLICT DO NOTHING;
INSERT INTO figma_catalog_demo.products (slug, name, description, category_slug, vendor) VALUES ('tripode-manfrotto-mh804', 'Trípode Manfrotto MH804', 'Trípode del Minor de foto', 'foto', 'Manfrotto') ON CONFLICT DO NOTHING;
INSERT INTO figma_catalog_demo.products (slug, name, description, category_slug, vendor) VALUES ('tripode-manfrotto-mvh500a', 'Trípode Manfrotto MVH500A', 'La cabeza soporta una carga de peso máxima de 11 libras y tiene un contrapeso precargado con resorte incorporado de 5.3 libras. Cuenta con un rango de inclinación de -70 ° / + 90 ° y proporciona una rotación panorámica de 360 ​​°.', 'tripodes', NULL) ON CONFLICT DO NOTHING;
INSERT INTO figma_catalog_demo.products (slug, name, description, category_slug, vendor) VALUES ('tripode-manfrotto-mvh502a', 'Trípode Manfrotto MVH502A', 'Viene con: Cuerpo, brazo, araña y bolsa.', 'tripodes', 'Manfrotto') ON CONFLICT DO NOTHING;
INSERT INTO figma_catalog_demo.products (slug, name, description, category_slug, vendor) VALUES ('tripodes-godox', 'Trípodes GODOX', NULL, 'foto', NULL) ON CONFLICT DO NOTHING;
INSERT INTO figma_catalog_demo.product_images (product_slug, image_filename, is_primary, sort_order) VALUES ('40-black-and-silver-umbrella', '926912.jpg', TRUE, 0) ON CONFLICT DO NOTHING;
INSERT INTO figma_catalog_demo.product_images (product_slug, image_filename, is_primary, sort_order) VALUES ('atomos-disco-duro-mastercaddy-4k', '475200.jpg', TRUE, 0) ON CONFLICT DO NOTHING;
INSERT INTO figma_catalog_demo.product_images (product_slug, image_filename, is_primary, sort_order) VALUES ('atomos-ninja-flame-7', '218162.jpg', TRUE, 0) ON CONFLICT DO NOTHING;
INSERT INTO figma_catalog_demo.product_images (product_slug, image_filename, is_primary, sort_order) VALUES ('avenger-steel-baby-stand', '212040.jpg', TRUE, 0) ON CONFLICT DO NOTHING;
INSERT INTO figma_catalog_demo.product_images (product_slug, image_filename, is_primary, sort_order) VALUES ('avenger-steel-combo-stand', '211880.jpg', TRUE, 0) ON CONFLICT DO NOTHING;
INSERT INTO figma_catalog_demo.product_images (product_slug, image_filename, is_primary, sort_order) VALUES ('boya-lavalier', '701242.jpg', TRUE, 0) ON CONFLICT DO NOTHING;
INSERT INTO figma_catalog_demo.product_images (product_slug, image_filename, is_primary, sort_order) VALUES ('fotometro-spectra', '132247.jpg', TRUE, 0) ON CONFLICT DO NOTHING;
INSERT INTO figma_catalog_demo.product_images (product_slug, image_filename, is_primary, sort_order) VALUES ('godox-xt-16-wireless-power-control-flash-trigger-2-4g-transmitter-and-receiver', '926918.jpg', TRUE, 0) ON CONFLICT DO NOTHING;
INSERT INTO figma_catalog_demo.product_images (product_slug, image_filename, is_primary, sort_order) VALUES ('grabadora-portatil-tascam-dr-05', '106102.jpg', TRUE, 0) ON CONFLICT DO NOTHING;
INSERT INTO figma_catalog_demo.product_images (product_slug, image_filename, is_primary, sort_order) VALUES ('grabadora-portatil-tascam-dr-05', '305345.jpg', FALSE, 1) ON CONFLICT DO NOTHING;
INSERT INTO figma_catalog_demo.product_images (product_slug, image_filename, is_primary, sort_order) VALUES ('hensel-9900-soft-bag', '1168023.jpg', TRUE, 0) ON CONFLICT DO NOTHING;
INSERT INTO figma_catalog_demo.product_images (product_slug, image_filename, is_primary, sort_order) VALUES ('ikan-f200', '212115.jpg', TRUE, 0) ON CONFLICT DO NOTHING;
INSERT INTO figma_catalog_demo.product_images (product_slug, image_filename, is_primary, sort_order) VALUES ('insta360-x3-360-camera', '2193689.jpg', TRUE, 0) ON CONFLICT DO NOTHING;
INSERT INTO figma_catalog_demo.product_images (product_slug, image_filename, is_primary, sort_order) VALUES ('lume-cube', '249033.jpg', TRUE, 0) ON CONFLICT DO NOTHING;
INSERT INTO figma_catalog_demo.product_images (product_slug, image_filename, is_primary, sort_order) VALUES ('lume-cube', '305347.jpg', FALSE, 1) ON CONFLICT DO NOTHING;
INSERT INTO figma_catalog_demo.product_images (product_slug, image_filename, is_primary, sort_order) VALUES ('luz-led-individual', '106118.jpg', TRUE, 0) ON CONFLICT DO NOTHING;
INSERT INTO figma_catalog_demo.product_images (product_slug, image_filename, is_primary, sort_order) VALUES ('oculus-quest', '623501.png', TRUE, 0) ON CONFLICT DO NOTHING;
INSERT INTO figma_catalog_demo.product_images (product_slug, image_filename, is_primary, sort_order) VALUES ('onyx-half-x-1-bi-color-led-3-point-light', '1252585.jpg', TRUE, 0) ON CONFLICT DO NOTHING;
INSERT INTO figma_catalog_demo.product_images (product_slug, image_filename, is_primary, sort_order) VALUES ('samsung-galaxy-s21-5g', '1166164.jpg', TRUE, 0) ON CONFLICT DO NOTHING;
INSERT INTO figma_catalog_demo.product_images (product_slug, image_filename, is_primary, sort_order) VALUES ('sk-400-ii-godox', '926898.jpg', TRUE, 0) ON CONFLICT DO NOTHING;
INSERT INTO figma_catalog_demo.product_images (product_slug, image_filename, is_primary, sort_order) VALUES ('sony-lavalier-uwp-d11', '106109.jpg', TRUE, 0) ON CONFLICT DO NOTHING;
INSERT INTO figma_catalog_demo.product_images (product_slug, image_filename, is_primary, sort_order) VALUES ('sony-lavalier-uwp-d11', '218326.jpg', FALSE, 1) ON CONFLICT DO NOTHING;
INSERT INTO figma_catalog_demo.product_images (product_slug, image_filename, is_primary, sort_order) VALUES ('sony-lavalier-uwp-v1', '106110.jpg', TRUE, 0) ON CONFLICT DO NOTHING;
INSERT INTO figma_catalog_demo.product_images (product_slug, image_filename, is_primary, sort_order) VALUES ('sony-lavalier-uwp-v1', '106109.jpg', FALSE, 1) ON CONFLICT DO NOTHING;
INSERT INTO figma_catalog_demo.product_images (product_slug, image_filename, is_primary, sort_order) VALUES ('sony-lavalier-uwp-v1', '105618.jpg', FALSE, 2) ON CONFLICT DO NOTHING;
INSERT INTO figma_catalog_demo.product_images (product_slug, image_filename, is_primary, sort_order) VALUES ('sony-vpll-converter', '106030.jpg', TRUE, 0) ON CONFLICT DO NOTHING;
INSERT INTO figma_catalog_demo.product_images (product_slug, image_filename, is_primary, sort_order) VALUES ('tascam-dr-40', '218332.jpg', TRUE, 0) ON CONFLICT DO NOTHING;
INSERT INTO figma_catalog_demo.product_images (product_slug, image_filename, is_primary, sort_order) VALUES ('tascam-dr-40', '106101.jpg', FALSE, 1) ON CONFLICT DO NOTHING;
INSERT INTO figma_catalog_demo.product_images (product_slug, image_filename, is_primary, sort_order) VALUES ('tascam-dr-40', '106103.jpg', FALSE, 2) ON CONFLICT DO NOTHING;
INSERT INTO figma_catalog_demo.product_images (product_slug, image_filename, is_primary, sort_order) VALUES ('tripode-manfrotto-mh804', '1473199.jpg', TRUE, 0) ON CONFLICT DO NOTHING;
INSERT INTO figma_catalog_demo.product_images (product_slug, image_filename, is_primary, sort_order) VALUES ('tripode-manfrotto-mvh502a', '106055.jpg', TRUE, 0) ON CONFLICT DO NOTHING;
INSERT INTO figma_catalog_demo.product_images (product_slug, image_filename, is_primary, sort_order) VALUES ('tripode-manfrotto-mvh502a', '106054.jpg', FALSE, 1) ON CONFLICT DO NOTHING;
INSERT INTO figma_catalog_demo.product_images (product_slug, image_filename, is_primary, sort_order) VALUES ('tripode-manfrotto-mvh502a', '105633.jpg', FALSE, 2) ON CONFLICT DO NOTHING;
INSERT INTO figma_catalog_demo.kits (slug, name, description, image_filename) VALUES ('kit-sony-pxw-z90v-1', 'KIT Sony PXW-Z90V #1', 'Viene con:

- Cámara Sony PXW-Z90V.
- Trípode Manfrotto 500A.', '478365.jpg') ON CONFLICT DO NOTHING;
INSERT INTO figma_catalog_demo.kits (slug, name, description, image_filename) VALUES ('kit-sony-pxw-z90v-2', 'KIT Sony PXW-Z90V #2', 'Viene con:

- Cámara Sony PXW-Z90V.
- Trípode Manfrotto 500A.', '478365.jpg') ON CONFLICT DO NOTHING;
INSERT INTO figma_catalog_demo.kits (slug, name, description, image_filename) VALUES ('kit-godox-foto-estudio-1', 'KIT GODOX foto estudio #1', 'El KIT Contiene:

- Maleta de transporte.

3 x Godox MS300 Monolight

    Power Cable
    Lamp Cover
    Modeling Lamp
    Limited 1-Year B&H Warranty

Godox XT-16 Wireless Power-Control Flash Trigger 2.4G (Transmitter and Receiver)

Godox CB-04 Hard Carrying Case with Wheels

    Limited 1-Year B&H Warranty

3 x Light Stand
Reflector
40" Black and Silver Umbrella
2 x 23.6 x 35.4" Softbox', '926912.jpg') ON CONFLICT DO NOTHING;
INSERT INTO figma_catalog_demo.kits (slug, name, description, image_filename) VALUES ('kit-godox-foto-estudio-2', 'KIT GODOX foto estudio #2', 'El KIT Contiene:

- Maleta de transporte.

3 x Godox MS300 Monolight

    Power Cable
    Lamp Cover
    Modeling Lamp
    Limited 1-Year B&H Warranty

Godox XT-16 Wireless Power-Control Flash Trigger 2.4G (Transmitter and Receiver)

Godox CB-04 Hard Carrying Case with Wheels

    Limited 1-Year B&H Warranty

3 x Light Stand
Reflector
40" Black and Silver Umbrella
2 x 23.6 x 35.4" Softbox', '926912.jpg') ON CONFLICT DO NOTHING;
INSERT INTO figma_catalog_demo.kits (slug, name, description, image_filename) VALUES ('kit-ikan-onyx-periodismo', 'KIT ikan Onyx-Periodismo', NULL, '1252603.jpg') ON CONFLICT DO NOTHING;
INSERT INTO figma_catalog_demo.kit_items (kit_slug, product_slug, quantity) VALUES ('kit-godox-foto-estudio-1', '2-x-23-6-x-35-4-softbox', 1) ON CONFLICT DO NOTHING;
INSERT INTO figma_catalog_demo.kit_items (kit_slug, product_slug, quantity) VALUES ('kit-godox-foto-estudio-1', '40-black-and-silver-umbrella', 2) ON CONFLICT DO NOTHING;
INSERT INTO figma_catalog_demo.kit_items (kit_slug, product_slug, quantity) VALUES ('kit-godox-foto-estudio-1', 'godox-xt-16-wireless-power-control-flash-trigger-2-4g-transmitter-and-receiver', 1) ON CONFLICT DO NOTHING;
INSERT INTO figma_catalog_demo.kit_items (kit_slug, product_slug, quantity) VALUES ('kit-godox-foto-estudio-1', 'sk-400-ii-godox', 3) ON CONFLICT DO NOTHING;
INSERT INTO figma_catalog_demo.kit_items (kit_slug, product_slug, quantity) VALUES ('kit-godox-foto-estudio-1', 'tripodes-godox', 3) ON CONFLICT DO NOTHING;
INSERT INTO figma_catalog_demo.kit_items (kit_slug, product_slug, quantity) VALUES ('kit-godox-foto-estudio-2', '2-x-23-6-x-35-4-softbox', 1) ON CONFLICT DO NOTHING;
INSERT INTO figma_catalog_demo.kit_items (kit_slug, product_slug, quantity) VALUES ('kit-godox-foto-estudio-2', '40-black-and-silver-umbrella', 2) ON CONFLICT DO NOTHING;
INSERT INTO figma_catalog_demo.kit_items (kit_slug, product_slug, quantity) VALUES ('kit-godox-foto-estudio-2', 'godox-xt-16-wireless-power-control-flash-trigger-2-4g-transmitter-and-receiver', 1) ON CONFLICT DO NOTHING;
INSERT INTO figma_catalog_demo.kit_items (kit_slug, product_slug, quantity) VALUES ('kit-godox-foto-estudio-2', 'sk-400-ii-godox', 3) ON CONFLICT DO NOTHING;
INSERT INTO figma_catalog_demo.kit_items (kit_slug, product_slug, quantity) VALUES ('kit-godox-foto-estudio-2', 'tripodes-godox', 3) ON CONFLICT DO NOTHING;
INSERT INTO figma_catalog_demo.kit_items (kit_slug, product_slug, quantity) VALUES ('kit-ikan-onyx-periodismo', 'ikan-np-f750-l-series-compatible-battery-7-4v-5800-mah', 6) ON CONFLICT DO NOTHING;
INSERT INTO figma_catalog_demo.kit_items (kit_slug, product_slug, quantity) VALUES ('kit-ikan-onyx-periodismo', 'ikan-stands', 3) ON CONFLICT DO NOTHING;
INSERT INTO figma_catalog_demo.kit_items (kit_slug, product_slug, quantity) VALUES ('kit-ikan-onyx-periodismo', 'onyx-half-x-1-bi-color-led-3-point-light', 3) ON CONFLICT DO NOTHING;
INSERT INTO figma_catalog_demo.kit_items (kit_slug, product_slug, quantity) VALUES ('kit-sony-pxw-z90v-1', 'sony-pxw-z90v', 1) ON CONFLICT DO NOTHING;
INSERT INTO figma_catalog_demo.kit_items (kit_slug, product_slug, quantity) VALUES ('kit-sony-pxw-z90v-1', 'tripode-manfrotto-mvh500a', 1) ON CONFLICT DO NOTHING;
INSERT INTO figma_catalog_demo.kit_items (kit_slug, product_slug, quantity) VALUES ('kit-sony-pxw-z90v-2', 'sony-pxw-z90v', 1) ON CONFLICT DO NOTHING;
INSERT INTO figma_catalog_demo.kit_items (kit_slug, product_slug, quantity) VALUES ('kit-sony-pxw-z90v-2', 'tripode-manfrotto-mvh500a', 1) ON CONFLICT DO NOTHING;
INSERT INTO figma_catalog_demo.example_units (product_slug, unit_label, listed_in_catalog) VALUES ('atomos-disco-duro-mastercaddy-4k', 'Unidad de ejemplo', TRUE) ON CONFLICT DO NOTHING;
INSERT INTO figma_catalog_demo.example_units (product_slug, unit_label, listed_in_catalog) VALUES ('atomos-ninja-flame-7', 'Unidad de ejemplo', TRUE) ON CONFLICT DO NOTHING;
INSERT INTO figma_catalog_demo.example_units (product_slug, unit_label, listed_in_catalog) VALUES ('boya-lavalier', 'Unidad de ejemplo', TRUE) ON CONFLICT DO NOTHING;
INSERT INTO figma_catalog_demo.example_units (product_slug, unit_label, listed_in_catalog) VALUES ('fotometro-spectra', 'Unidad de ejemplo', TRUE) ON CONFLICT DO NOTHING;
INSERT INTO figma_catalog_demo.example_units (product_slug, unit_label, listed_in_catalog) VALUES ('grabadora-portatil-tascam-dr-05', 'Unidad de ejemplo', TRUE) ON CONFLICT DO NOTHING;
INSERT INTO figma_catalog_demo.example_units (product_slug, unit_label, listed_in_catalog) VALUES ('ikan-f200', 'Unidad de ejemplo', TRUE) ON CONFLICT DO NOTHING;
INSERT INTO figma_catalog_demo.example_units (product_slug, unit_label, listed_in_catalog) VALUES ('insta360-x3-360-camera', 'Unidad de ejemplo', TRUE) ON CONFLICT DO NOTHING;
INSERT INTO figma_catalog_demo.example_units (product_slug, unit_label, listed_in_catalog) VALUES ('lume-cube', 'Unidad de ejemplo', TRUE) ON CONFLICT DO NOTHING;
INSERT INTO figma_catalog_demo.example_units (product_slug, unit_label, listed_in_catalog) VALUES ('luz-led-individual', 'Unidad de ejemplo', TRUE) ON CONFLICT DO NOTHING;
INSERT INTO figma_catalog_demo.example_units (product_slug, unit_label, listed_in_catalog) VALUES ('oculus-quest', 'Unidad de ejemplo', TRUE) ON CONFLICT DO NOTHING;
INSERT INTO figma_catalog_demo.example_units (product_slug, unit_label, listed_in_catalog) VALUES ('onyx-half-x-1-bi-color-led-3-point-light', 'Unidad de ejemplo', TRUE) ON CONFLICT DO NOTHING;
INSERT INTO figma_catalog_demo.example_units (product_slug, unit_label, listed_in_catalog) VALUES ('samsung-galaxy-s21-5g', 'Unidad de ejemplo', TRUE) ON CONFLICT DO NOTHING;
INSERT INTO figma_catalog_demo.example_units (product_slug, unit_label, listed_in_catalog) VALUES ('sony-lavalier-uwp-d11', 'Unidad de ejemplo', TRUE) ON CONFLICT DO NOTHING;
INSERT INTO figma_catalog_demo.example_units (product_slug, unit_label, listed_in_catalog) VALUES ('sony-lavalier-uwp-v1', 'Unidad de ejemplo', TRUE) ON CONFLICT DO NOTHING;
INSERT INTO figma_catalog_demo.example_units (product_slug, unit_label, listed_in_catalog) VALUES ('sony-vpll-converter', 'Unidad de ejemplo', TRUE) ON CONFLICT DO NOTHING;
INSERT INTO figma_catalog_demo.example_units (product_slug, unit_label, listed_in_catalog) VALUES ('tascam-dr-40', 'Unidad de ejemplo', TRUE) ON CONFLICT DO NOTHING;
INSERT INTO figma_catalog_demo.example_units (product_slug, unit_label, listed_in_catalog) VALUES ('tripode-manfrotto-mh804', 'Unidad de ejemplo', TRUE) ON CONFLICT DO NOTHING;
INSERT INTO figma_catalog_demo.example_units (product_slug, unit_label, listed_in_catalog) VALUES ('tripode-manfrotto-mvh502a', 'Unidad de ejemplo', TRUE) ON CONFLICT DO NOTHING;
INSERT INTO figma_catalog_demo.stock_item_examples (product_slug, name, listed_in_catalog) VALUES ('40-black-and-silver-umbrella', '40" Black and Silver Umbrella', TRUE) ON CONFLICT DO NOTHING;
INSERT INTO figma_catalog_demo.stock_item_examples (product_slug, name, listed_in_catalog) VALUES ('avenger-steel-baby-stand', 'Avenger Steel Baby Stand', TRUE) ON CONFLICT DO NOTHING;
INSERT INTO figma_catalog_demo.stock_item_examples (product_slug, name, listed_in_catalog) VALUES ('avenger-steel-combo-stand', 'Avenger Steel Combo Stand', TRUE) ON CONFLICT DO NOTHING;
INSERT INTO figma_catalog_demo.stock_item_examples (product_slug, name, listed_in_catalog) VALUES ('godox-xt-16-wireless-power-control-flash-trigger-2-4g-transmitter-and-receiver', 'Godox XT-16 Wireless Power-Control Flash Trigger 2.4G (Transmitter and Receiver)', TRUE) ON CONFLICT DO NOTHING;
INSERT INTO figma_catalog_demo.stock_item_examples (product_slug, name, listed_in_catalog) VALUES ('hensel-9900-soft-bag', 'Hensel 9900 Soft Bag', TRUE) ON CONFLICT DO NOTHING;
INSERT INTO figma_catalog_demo.stock_item_examples (product_slug, name, listed_in_catalog) VALUES ('sk-400-ii-godox', 'SK 400 II GODOX', TRUE) ON CONFLICT DO NOTHING;
