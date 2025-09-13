
import { JSX } from "react";
import Card from "./card";
import { Available } from "../model/game";
import Link from "next/link";

export default function GameCard({ icon, title, available, href }: { icon: string, title: string, available?: Array<Available>, href?: string}) {
    href = href ?? "#";
    const links = available?.map((value: Available) => {
        return <a className="underline" href={value.url} key={value.store_name}>{value.store_name}</a>
    });
    
    const links_as_text = links?.reduce((previous: JSX.Element, current: JSX.Element) => {
        return <>{previous}, {current}</>
    });

    return (
        <Card className="flex flex-row">
            <Link className="contents" href={href}>
                <img src={icon} className="s-25 min-h-25 max-h-25 rounded-md" />
            </Link>
            <div className="mx-2 my-2 w-full">
                <Link className="inline-block text-lg" href={href}>{title}</Link>
                <p className="text-current/80 text-sm">
                    {available && <>Available on: {links_as_text}</>}
                </p>
            </div>
        </Card>
    );
}