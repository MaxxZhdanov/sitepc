import { ComponentCard } from "./components/ComponentCard";

interface Component {
  name: string;
  type: string;
  price: number;
  image: string;
  specs: string[];
  link?: string;
}

const components: Component[] = [
  {
    name: "MSI B850 Gaming Plus WiFi",
    type: "Материнська плата",
    price: 11985,
    image:
      "https://img.telemart.ua/779680-982391/msi-b850-gaming-plus-wifi-pz-sam5-amd-b850.jpg",
    specs: [
      "Сокет: AM5",
      "Чіпсет: AMD B850",
      "Wi-Fi 6E + Bluetooth",
      "4x DDR5 слотів",
    ],
    link: "https://telemart.ua/products/msi-b850-gaming-plus-wifi-pz-sam5-amd-b850/?sl=1&gad_source=1&gad_campaignid=17416519818&gbraid=0AAAAADRa5af_gvLG9WfWoAV38dKIQVemt&gclid=EAIaIQobChMIu4a28Of6jgMVqUNBAh0DDAN1EAQYASABEgJI2vD_BwE",
  },
  {
    name: "AMD Ryzen 7 7700",
    type: "Процесор",
    price: 10779,
    image:
      "https://img.telemart.ua/537769-686742/amd-ryzen-7-7700-3853ghz-32mb-sam5-tray-100-000000592.png",
    specs: [
      "8 ядер / 16 потоків",
      "Базова частота: 3.8 ГГц",
      "Boost частота: до 5.3 ГГц",
      "TDP: 65W",
    ],
    link: "https://telemart.ua/products/amd-ryzen-7-7700-3853ghz-32mb-sam5-tray-100-000000592/",
  },
  {
    name: "GIGABYTE RTX 5070",
    type: "Відеокарта",
    price: 28625,
    image:
      "https://brain.com.ua/static/images/prod_img/7/5/U1016875_1739770686.jpg",
    specs: [
      "12GB GDDR6X",
      "4K Gaming Ready",
      "Ray Tracing & DLSS 3",
      "Boost Clock: 2505 MHz",
    ],
    link: "https://brain.com.ua/ukr/Videokarta_MSI_GeForce_RTX5070_12Gb_VENTUS_3X_OC_RTX_5070_12G_VENTUS_3X_OC-p1196947.html?utm_content=shopping&gad_source=1&gad_campaignid=17336023386&gbraid=0AAAAADeyRd7hRVBvTUqJfo6FEwCTvnnEk&gclid=EAIaIQobChMIvpr38_L6jgMV_CGiAx2Q4iXQEAYYAyABEgIXvPD_BwE",
  },
  {
    name: "Kingston DDR5 32GB (2x16GB) 6000MHz Fury Beast",
    type: "Оперативна пам'ять",
    price: 5649,
    image:
      "https://img.telemart.ua/619247-765478/kingston-ddr5-32gb-2x16gb-6000mhz-fury-beast-black-kf560c30bbk2-32.jpg",
    specs: [
      "32GB (2x16GB) DDR5",
      "Частота: 6000 МГц",
      "Латентність: CL30",
      "Підсвітка: Немає",
    ],
    link: "https://telemart.ua/products/kingston-ddr5-32gb-2x16gb-6000mhz-fury-beast-black-kf560c30bbk2-32/",
  },
  {
    name: "Kingston KC3000 1TB M.2 NVMe",
    type: "SSD накопичувач",
    price: 4569,
    image:
      "https://img.telemart.ua/390090-542534/kingston-kc3000-3d-nand-tlc-1tb-m2-2280-pci-e-nvme-x4-skc3000s1024g.jpg",
    specs: [
      "Ємність: 1TB",
      "Інтерфейс: M.2 PCIe 4.0",
      "Швидкість читання: до 7000 МБ/с",
      "3D NAND TLC",
    ],
    link: "https://telemart.ua/products/kingston-kc3000-3d-nand-tlc-1tb-m2-2280-pci-e-nvme-x4-skc3000s1024g/",
  },
  {
    name: "MSI MAG 850W PCIe5",
    type: "Блок живлення",
    price: 5599,
    image:
      "https://img.telemart.ua/526140-674842/msi-mag-850w-pcie5-a850gl.png",
    specs: [
      "Потужність: 850W",
      "Сертифікат: 80+ Gold",
      "Модульний кабель-менеджмент",
      "PCIe 5.0 ready",
    ],
    link: "https://telemart.ua/products/msi-mag-850w-pcie5-a850gl/",
  },
  {
    name: "SAMA V Nature SV-05",
    type: "Корпус",
    price: 2999,
    image:
      "https://img.telemart.ua/679095-912474/sama-v-nature-sv-05-bez-bp-black.jpg",
    specs: [
      "Mid Tower",
      "Матеріал: SPCC сталь",
      "Підтримка ATX/mATX/ITX",
      "Без блока живлення",
    ],
    link: "https://telemart.ua/products/sama-v-nature-sv-05-bez-bp-black/",
  },
  {
    name: "MSI MAG CoreLiquid E240",
    type: "Охолодження процесора",
    price: 4999,
    image:
      "https://img.telemart.ua/549348-698074/msi-mag-coreliquid-e240-black.jpg",
    specs: [
      "Рідинне охолодження AIO",
      "Радіатор: 240мм",
      "Підтримка AMD AM5/AM4",
      "RGB підсвітка",
    ],
    link: "https://telemart.ua/products/msi-mag-coreliquid-e240-black/",
  },
  {
    name: "Coolmoon CM-VT192 Black",
    type: "Тримач відеокарти",
    price: 249,
    image:
      "https://img.telemart.ua/467483-606250/coolmoon-cm-vt192-aluminum-alloy-graphics-video-stand-black.jpg",
    specs: [],
    link: "https://telemart.ua/products/coolmoon-cm-vt192-aluminum-alloy-graphics-video-stand-black/",
  },
];

export default function App() {
  // Функція для розрахунку загальної суми
  const calculateTotal = () => {
    return components.reduce(
      (total, component) => total + component.price,
      0,
    );
  };

  // Форматування ціни
  const formatPrice = (price: number) => {
    return `₴${price.toLocaleString("uk-UA")}`;
  };

  const totalPrice = calculateTotal();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="container mx-auto px-4 py-8">
        {/* Заголовок */}
        <div className="text-center mb-12">
          <h1 className="text-4xl mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Компоненти для збірки пк
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Повна конфігурація на базі AMD Ryzen 7 7700 для для
            монтажу і сучасних ігор у 4K роздільності
          </p>
        </div>

        {/* Картки компонентів */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-12">
          {components.map((component, index) => (
            <ComponentCard
              key={index}
              name={component.name}
              type={component.type}
              price={component.price}
              image={component.image}
              specs={component.specs}
              link={component.link}
            />
          ))}
        </div>

        {/* Підсумкова інформація */}
        <div className="bg-white rounded-xl p-6 shadow-sm border max-w-2xl mx-auto">
          <h3 className="text-lg mb-6 text-center">
            Загальна вартість збірки
          </h3>

          {/* Список всіх компонентів з цінами */}
          <div className="space-y-3 mb-6">
            {components.map((component, index) => (
              <div
                key={index}
                className="flex justify-between items-center text-sm border-b border-gray-100 pb-2"
              >
                <span className="text-muted-foreground">
                  {component.type}:
                </span>
                <span>{formatPrice(component.price)}</span>
              </div>
            ))}
          </div>

          {/* Загальна сума */}
          <div className="border-t pt-4">
            <div className="flex justify-between items-center">
              <span className="text-lg">
                Загальна вартість:
              </span>
              <span className="text-3xl text-primary">
                {formatPrice(totalPrice)}
              </span>
            </div>
            <p className="text-sm text-muted-foreground mt-2 text-center">
              *Ціни можуть змінюватися
            </p>
          </div>
        </div>

        {/* Додаткова інформація */}
        <div className="mt-12 text-center">
          <p className="text-sm text-muted-foreground">
            Повна збірка включає усі необхідні компоненти для
            ігрового ПК
          </p>
        </div>
      </div>
    </div>
  );
}