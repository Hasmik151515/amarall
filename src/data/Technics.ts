import pitakIcon from "../assets/pitak.png";

export interface TechnicsItem {
    image: string;
    title: string;
    description: string;
    price: string;
    icon: string;
}

export const TechnicsData: TechnicsItem[] = [
    {
        image: "https://amaranoc.am/_next/image?url=https%3A%2F%2Fapi.amaranoc.am%2F1724336474729--0.7810543034069704image.webp&w=1920&q=75",
        title: "Fire Show",
        description: "The fire show will create a bright and wonderful entertainment that will always be imprinted in your memory. Mastering the art of playing with fire, our",
        price: "50000Դ",
        icon: pitakIcon,
    },
    {
        image: "https://amaranoc.am/_next/image?url=https%3A%2F%2Fapi.amaranoc.am%2F1724338250161--0.20494831224542853image.webp&w=1920&q=75",
        title: "Violinist",
        description: "Our talented musicians will create a unique atmosphere that will fill your event with musical wonders, from classical sounds to modern hits. Accompanied by melodies, you will",
        price: "80000Դ",
        icon: pitakIcon,
    },
    {
        image: "https://amaranoc.am/_next/image?url=https%3A%2F%2Fapi.amaranoc.am%2F1724338250161--0.20494831224542853image.webp&w=1920&q=75",
        title: "Violinist",
        description: "Our talented musicians will create a unique atmosphere that will fill your event with musical wonders, from classical sounds to modern hits. Accompanied by melodies, you will",
        price: "80000Դ",
        icon: pitakIcon,
    },
];
