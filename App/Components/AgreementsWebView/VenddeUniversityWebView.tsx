const VenddeUni = (videoId, color = '#000') => {
  let style = 'background-color:' + color + ';';
  return {
    html: `<html>
    <Body style="${style}">
    <meta  name="viewport" content="width=device-width, initial-scale=0.7">
    <iframe id="player1" initial-scale=1.0; width="100%" position: absolute; height="100%" src="${videoId}" frameborder="0" allow="autoplay; encrypted-media" allowfullscreen webkitallowfullscreen mozallowfullscreen ></iframe>
    </meta>
    </Body>
    </html>`,
  };
};

export {VenddeUni};

// const VenddeUni = (videoId, color = '#000') => {
//   let style = 'background-color:' + color + ';'
//   return {
//     html: `<html>
//     <body style="${style}">

//     <iframe id="player1" initial-scale=1.0; width="100%" position: absolute; height="100%" src="${videoId}" frameborder="0" allow="autoplay; encrypted-media" allowfullscreen webkitallowfullscreen mozallowfullscreen ></iframe>
//     </body>

//     </html>`,
//   };
// };

// export { VenddeUni };
