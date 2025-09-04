import Pdf from "./Pdf";
import React from "react";
import ReactDOMServer from 'react-dom/server';


export const generateHTML = async ({
    date,
    products,
}) => {
    try {
        const html = await  ReactDOMServer.renderToString(<Pdf date={date} products={products}/>);
        return html;
    } catch (error) {
        console.error("Error compiling the document:", error);
        throw error;
    }

};

