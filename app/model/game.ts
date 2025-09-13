
export class Available {
    store_name: string;
    url: string;

    constructor(store_name: string, url: string) {
        this.store_name = store_name;
        this.url = url;
    }
}

export class GameModel {
    title: string;
    slug: string;
    banner: string;
    icon: string;
    screenshot: string;
    href: string;
    available: Available[];
    description?: string;

    constructor(title: string, slug: string, available?: Available[], description?: string) {
        this.title = title;
        this.slug = slug;
        this.banner = `/banners/${slug}.png`;
        this.icon = `/icons/${slug}.png`;
        this.screenshot = `/screenshots/${slug}.png`;
        this.available = available ?? []
        this.href = `/games/${slug}`;
        this.description = description;
    }
}