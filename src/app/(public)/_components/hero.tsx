import { Button } from "@/components/ui/button";
import Image from "next/image";
import doctorImg from "../../../../public/moni.png";

export function Hero() {
    return (
        <section className="bg-green-50">
            <div className="container mx-auto px-4 pt-20 sm:px-6 lg:px-8 pb-4 sm:pb-0">
                <main className="flex items-center justify-center">
                    <article className="flex-2 max-w-3xl space-y-8 flex flex-col justify-center">
                        <h1 className="text-4xl  lg:text-5xl font-bold max-w-2xl tracking-tight">
                            Encontre o melhor trabalho odontológico para você
                        </h1>
                        <p className="text-base md:text-lg text-gray-600">
                            Sou uma profissional da saúde com foco no melhor atendimento odontológico. Aqui você encontra uma variedade de serviços e profissionais qualificados para atender às suas necessidades.
                        </p>

                        <Button className="bg-emerald-500 hover:bg-emerald-300 w-fit px-6 font-semibold">
                            Encontre uma clinica
                        </Button>
                    </article>

                    <div className="hidden lg:block">
                        <Image
                            src={doctorImg}
                            alt="Imagem de um dentista"
                            width={340}
                            height={400}
                            className="object-contain"
                            // qlqr coisa tira o width e height e a classe para deixa a ft maior
                            quality={100}
                            priority
                        />
                    </div>
                </main>
            </div>
        </section>
    )
}