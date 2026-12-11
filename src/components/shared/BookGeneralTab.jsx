import { BookCharacteristics } from "@/components";
import Link from "next/link";

export function BookGeneralTab({ book }) {
    return (
        <div className="flex gap-0 w-full">
            { console.log(book) }
            <div className="flex flex-col gap-2 w-1/2 p-6 border-r border-zinc-900">
                <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-400">
                    Автори
                </h3>

                { book?.authors?.map((author, id) => (
                    <Link href="#" className="flex flex-col gap-4 underline font-semibold text-indigo-200 
                    transition-all duration-200 hover:opacity-80" key={ id }>
                        <p>
                            <span>{ author.first_name }</span> <span>{ author.last_name }</span>    
                        </p>
                    </Link>
                )) }
            </div>

            <BookCharacteristics book={book} />
        </div>
    );
}