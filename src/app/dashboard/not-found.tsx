import { FaceSad } from "@gravity-ui/icons";
import { Link, LinkIcon } from "@heroui/react";

export default async function NotFound() {
    return (
        <div className="mx-auto flex w-full max-w-lg flex-col gap-4 items-center">
            <FaceSad className="text-black" width={80} height={80}/>
            <h1 className="text-xl text-black">Página não encontrada</h1>
            <p className="text-gray-600">
                Voltar para o <Link className="text-blue-500" href="/dashboard">início<LinkIcon /></Link>.
            </p>
        </div>
    );
}