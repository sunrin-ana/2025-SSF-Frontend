import { component$ } from "@builder.io/qwik";



export default component$(() => {
    return (
        <div class="w-full h-full">
            404 Not found
            <div class="flex justify-center items-center h-full">
                <button class="bg-button-color-1 h-12 text-default py-3 px-4 rounded-xl hover:bg-opacity-80 transition-colors">Home</button>
            </div>
        </div>
    );
});