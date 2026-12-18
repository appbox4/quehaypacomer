/* Catálogo de productos y precios de ¿Qué hay pa' comer?
   Para cambiar un precio, edite el número de "p" en la línea del producto.
   n: nombre en la tienda D1 · p: precio en pesos · s: tamaño (gramos, mililitros o unidades)
   t: etiquetas para dietas y alergias (carne pollo res cerdo pescado marisco lacteo huevo gluten carbo legumbre azucar)
   g: nombre genérico para otras tiendas · r: nombre dentro de las recetas · u: singular y plural si se cuenta por unidades */
window.CAT={
"fecha":"diciembre de 2026",
"D1":{
"pollo":{"n":"Trozos de Pechuga Brasset 500 g","p":9490,"s":500,"t":"carne pollo","g":"Pechuga de pollo 500 g","r":"pechuga de pollo"},
"tilapia":{"n":"Filetes de Tilapia Captain Bay 400 g","p":13950,"s":400,"t":"pescado","g":"Filete de tilapia 400 g","r":"filete de tilapia"},
"atun":{"n":"Atún en Agua Carlo Forte 170 g","p":4450,"s":170,"t":"pescado","g":"Atún en agua 170 g","r":"atún en agua"},
"huevo":{"n":"Huevos AA Sol Naciente x12","p":7990,"s":12,"t":"huevo","g":"Huevos x12","r":"huevo","u":["huevo","huevos"]},
"leche":{"n":"Leche Entera Latti bolsa 900 ml","p":3150,"s":900,"t":"lacteo","g":"Leche entera 900 ml","r":"leche"},
"queso":{"n":"Queso Mozzarella Tajado Latti 400 g","p":10500,"s":400,"t":"lacteo","g":"Queso mozzarella 400 g","r":"queso mozzarella"},
"arroz":{"n":"Arroz Estándar Albar 500 g","p":1750,"s":500,"t":"carbo","g":"Arroz 500 g","r":"arroz"},
"lenteja":{"n":"Lenteja El Estío 500 g","p":1590,"s":500,"t":"carbo legumbre","g":"Lentejas 500 g","r":"lentejas"},
"papa":{"n":"Papa Pareja La Huerta 2,5 kg","p":9990,"s":2500,"t":"carbo","g":"Papa 2,5 kg","r":"papa"},
"tomate":{"n":"Tomate Chonto 1 kg","p":4600,"s":1000,"t":"","g":"Tomate 1 kg","r":"tomate"},
"cebolla":{"n":"Cebolla Cabezona 1 kg","p":3700,"s":1000,"t":"","g":"Cebolla cabezona 1 kg","r":"cebolla cabezona"},
"platano":{"n":"Plátano 1 kg","p":3650,"s":1000,"t":"carbo","g":"Plátano 1 kg","r":"plátano"},
"banano":{"n":"Banano unidad","p":500,"s":1,"t":"carbo","g":"Banano (unidad)","r":"banano","u":["banano","bananos"]},
"manzana":{"n":"Manzana Royal Gala 1 kg","p":10500,"s":1000,"t":"carbo","g":"Manzana 1 kg","r":"manzana"},
"limon":{"n":"Limón Tahití 1 kg","p":3800,"s":1000,"t":"","g":"Limón 1 kg","r":"limón"},
"salmon":{"n":"Filetes de Salmón Captain Bay 350 g","p":21950,"s":350,"t":"pescado","g":"Filete de salmón 350 g","r":"salmón"},
"camaron":{"n":"Camarón Precocido Captain Bay 400 g","p":19200,"s":400,"t":"marisco","g":"Camarón precocido 400 g","r":"camarones"},
"pechugaf":{"n":"Filetes de Pechuga Brasset 600 g","p":16800,"s":600,"t":"carne pollo","g":"Filetes de pechuga 600 g","r":"pechuga en filetes"},
"milanesa":{"n":"Milanesa de Pollo Apanada Brasset 320 g","p":8490,"s":320,"t":"carne pollo gluten","g":"Milanesa de pollo 320 g","r":"milanesa de pollo"},
"nuggets":{"n":"Nuggets de Pollo Premium Brasset 300 g","p":7850,"s":300,"t":"carne pollo gluten","g":"Nuggets de pollo 300 g","r":"nuggets de pollo"},
"papafr":{"n":"Papas a la Francesa Toastatas 500 g","p":4750,"s":500,"t":"carbo","g":"Papas a la francesa 500 g","r":"papas a la francesa"},
"crema":{"n":"Crema de Leche Larga Vida 200 g","p":2400,"s":200,"t":"lacteo","g":"Crema de leche 200 g","r":"crema de leche"},
"arandano":{"n":"Arándanos 125 g","p":6500,"s":125,"t":"","g":"Arándanos 125 g","r":"arándanos"},
"aceite":{"n":"Aceite Vegetal Imatá 3.000 ml","p":19490,"s":3000,"t":"","g":"Aceite vegetal 3 L","r":"aceite"},
"sal":{"n":"Sal Refisal 1.000 g","p":2900,"s":1000,"t":"","g":"Sal 1 kg","r":"sal"},
"jnaranja":{"n":"Jugo Naranja Fresco Tree Fruts 1 L","p":6600,"s":1000,"t":"","g":"Jugo de naranja 1 L","r":"jnaranja"},
"jmandarina":{"n":"Jugo de Mandarina Tree Fruts 1 L","p":8250,"s":1000,"t":"","g":"Jugo de mandarina 1 L","r":"jmandarina"},
"pulpa":{"n":"Pulpa Congelada Tree Fruts 3 und 480 g (mango, mora y guanábana)","p":6300,"s":750,"t":"","g":"Pulpa congelada de fruta (mora, mango, guanábana)","r":"pulpa"},
"gaseosa":{"n":"Gaseosa Coca-Cola Original 1.750 ml","p":6490,"s":1750,"t":"","g":"Gaseosa 1,75 L","r":"gaseosa"},
"agua":{"n":"Agua sin gas Omi 5.000 ml","p":3750,"s":5000,"t":"","g":"Agua sin gas 5 L","r":"agua"},
"res":{"n":"Molida de Res 85/15 Red Cut 500 g","p":15700,"s":500,"t":"carne res","g":"Carne molida de res 500 g","r":"carne molida de res"},
"lomo":{"n":"Lomo de Cerdo Red Cut 500 g","p":13450,"s":500,"t":"carne cerdo","g":"Lomo de cerdo 500 g","r":"lomo de cerdo"},
"muslo":{"n":"Maxi Muslos de Pollo Brasset 800 g","p":9990,"s":800,"t":"carne pollo","g":"Muslos de pollo 800 g","r":"muslos de pollo"},
"pasta":{"n":"Espagueti Capríssima Maxipack 1.000 g","p":3850,"s":1000,"t":"gluten carbo","g":"Espagueti 1 kg","r":"espagueti"},
"frijol":{"n":"Fríjol Cargamanto Rojo El Estío 500 g","p":6950,"s":500,"t":"carbo legumbre","g":"Fríjol cargamanto 500 g","r":"fríjol cargamanto"},
"garbanzo":{"n":"Garbanzo El Estío 500 g","p":2690,"s":500,"t":"carbo legumbre","g":"Garbanzo 500 g","r":"garbanzos"},
"avena":{"n":"Avena en Hojuelas Fit Graan 400 g","p":2250,"s":400,"t":"gluten carbo","g":"Avena en hojuelas 400 g","r":"avena en hojuelas"},
"arepa":{"n":"Arepa Blanca Masmaí 5 und 500 g","p":1990,"s":5,"t":"carbo","g":"Arepas blancas x5","r":"arepa","u":["arepa","arepas"]},
"pan":{"n":"Pan Tajado Blanco Horneaditos 450 g","p":2990,"s":450,"t":"gluten carbo","g":"Pan tajado 450 g","r":"pan tajado"},
"zanahoria":{"n":"Zanahoria 1 kg","p":2300,"s":1000,"t":"","g":"Zanahoria 1 kg","r":"zanahoria"},
"brocoli":{"n":"Brócoli unidad","p":6990,"s":350,"t":"","g":"Brócoli (unidad)","r":"brócoli"},
"pimenton":{"n":"Pimentón unidad","p":1650,"s":150,"t":"","g":"Pimentón (unidad)","r":"pimentón"},
"pepino":{"n":"Pepino cohombro unidad","p":2050,"s":250,"t":"","g":"Pepino cohombro (unidad)","r":"pepino"},
"aguacate":{"n":"Aguacate Hass La Huerta unidad","p":1150,"s":220,"t":"","g":"Aguacate (unidad)","r":"aguacate"},
"mazorca":{"n":"Mazorca unidad","p":3500,"s":300,"t":"carbo","g":"Mazorca (unidad)","r":"mazorca"},
"champinon":{"n":"Champiñón 250 g","p":7990,"s":250,"t":"","g":"Champiñón 250 g","r":"champiñones"},
"ensalada":{"n":"Ensalada Verde La Huerta 150 g","p":8990,"s":150,"t":"","g":"Ensalada verde lista 150 g","r":"ensalada verde"},
"lechedl":{"n":"Leche Deslactosada Latti bolsa 900 ml","p":3250,"s":900,"t":"lacteo","g":"Leche deslactosada 900 ml","r":"leche deslactosada"},
"espinaca":{"n":"Espinaca La Huerta 200 g","p":3350,"s":200,"t":"","g":"Espinaca 200 g","r":"espinaca"},
"lechuga":{"n":"Lechuga Verde Crespa La Huerta 180 g","p":2850,"s":180,"t":"","g":"Lechuga crespa 180 g","r":"lechuga"},
"mango":{"n":"Mango unidad","p":3990,"s":350,"t":"carbo","g":"Mango (unidad)","r":"mango"},
"uva":{"n":"Uva Verde sin Semilla 400 g","p":10350,"s":400,"t":"carbo","g":"Uva verde 400 g","r":"uvas"},
"papamini":{"n":"Papa Mini 1 kg","p":3990,"s":1000,"t":"carbo","g":"Papa mini 1 kg","r":"papa mini"},
"mixverd":{"n":"Mix de Verduras Cooltivo 500 g","p":5700,"s":500,"t":"","g":"Mezcla de verduras congeladas 500 g","r":"mezcla de verduras"},
"maiz":{"n":"Maíz Tierno Cooltivo 340 g","p":5250,"s":340,"t":"carbo","g":"Maíz tierno 340 g","r":"maíz tierno"},
"cerdomol":{"n":"Molida de Cerdo Red Cut 500 g","p":11450,"s":500,"t":"carne cerdo","g":"Carne molida de cerdo 500 g","r":"carne molida de cerdo"},
"cerdopulpa":{"n":"Pulpa de Cerdo Red Cut 500 g","p":11950,"s":500,"t":"carne cerdo","g":"Pulpa de cerdo 500 g","r":"pulpa de cerdo"},
"chicharron":{"n":"Chicharrón Red Cut 500 g","p":7950,"s":500,"t":"carne cerdo","g":"Chicharrón 500 g","r":"chicharrón"},
"cerdomil":{"n":"Milanesa de Cerdo Red Cut 500 g","p":12450,"s":500,"t":"carne cerdo gluten","g":"Milanesa de cerdo 500 g","r":"milanesa de cerdo"},
"costilla":{"n":"Costilla de Cerdo Red Cut/Fazenda 500 g","p":11850,"s":500,"t":"carne cerdo","g":"Costilla de cerdo 500 g","r":"costilla de cerdo"},
"alitas":{"n":"Alitas de Pollo BBQ 900 g","p":15700,"s":900,"t":"carne pollo","g":"Alitas de pollo 900 g","r":"alitas de pollo"},
"pollosurt":{"n":"Surtido de Pollo Marinado 500 g","p":5200,"s":500,"t":"carne pollo","g":"Pollo marinado 500 g","r":"pollo marinado"},
"salchicha":{"n":"Salchicha Tradicional Viandé 400 g","p":6500,"s":400,"t":"carne cerdo res","g":"Salchichas 400 g","r":"salchicha"},
"jamon":{"n":"Jamón Sándwich Viandé 300 g","p":9490,"s":300,"t":"carne cerdo","g":"Jamón sándwich 300 g","r":"jamón"},
"tocineta":{"n":"Tocineta Ahumada Viandé 150 g","p":6900,"s":150,"t":"carne cerdo","g":"Tocineta 150 g","r":"tocineta"},
"campesino":{"n":"Queso Campesino Latti 350 g","p":9490,"s":350,"t":"lacteo","g":"Queso campesino 350 g","r":"queso campesino"},
"mantequilla":{"n":"Mantequilla Latti 200 g","p":9990,"s":200,"t":"lacteo","g":"Mantequilla 200 g","r":"mantequilla"},
"harinamaiz":{"n":"Harina de Maíz Pan 800 g","p":2700,"s":800,"t":"carbo","g":"Harina de maíz precocida 800 g","r":"harina de maíz"},
"pancake":{"n":"Premezcla para Pancakes Quicksy 300 g","p":3800,"s":300,"t":"gluten carbo lacteo huevo azucar","g":"Premezcla para pancakes 300 g","r":"premezcla para pancakes"},
"panela":{"n":"Panela Fraccionada El Refugio 1 kg","p":6450,"s":1000,"t":"carbo azucar","g":"Panela 1 kg","r":"panela"},
"azucar":{"n":"Azúcar Blanca 1 kg","p":3390,"s":1000,"t":"carbo azucar","g":"Azúcar 1 kg","r":"azúcar"},
"fideo":{"n":"Fideo Comarrico Clásica 250 g","p":1700,"s":250,"t":"gluten carbo","g":"Fideo 250 g","r":"fideo"},
"lasana":{"n":"Pasta para Lasaña Deliziare 450 g","p":5490,"s":450,"t":"gluten carbo","g":"Pasta para lasaña 450 g","r":"pasta para lasaña"},
"frijolz":{"n":"Fríjol Rojo El Estío 500 g","p":2990,"s":500,"t":"carbo legumbre","g":"Fríjol 500 g","r":"fríjol"},
"caraota":{"n":"Fríjol Caraota El Estío 500 g","p":2800,"s":500,"t":"carbo legumbre","g":"Fríjol negro 500 g","r":"fríjol negro (caraota)"},
"granola":{"n":"Granola Chunks Frutos Amarillos Fit Graan 300 g","p":7350,"s":300,"t":"gluten carbo azucar","g":"Granola 300 g","r":"granola"},
"chocolate":{"n":"Chocolate de la Taza Tradicional 500 g","p":10650,"s":500,"t":"azucar","g":"Chocolate de mesa 500 g","r":"chocolate de mesa"},
"salsatomate":{"n":"Salsa de Tomate Zev 500 g","p":4490,"s":500,"t":"","g":"Salsa de tomate 500 g","r":"salsa de tomate"},
"napolitana":{"n":"Salsa Napolitana Deliziare 400 g","p":6600,"s":400,"t":"","g":"Salsa napolitana 400 g","r":"salsa napolitana"},
"arepachocolo":{"n":"Arepa de Chócolo Masmaí 5 und 400 g","p":3250,"s":5,"t":"carbo","g":"Arepas de chócolo x5","r":"arepa de chócolo","u":["arepa de chócolo","arepas de chócolo"]},
"arepaqueso":{"n":"Arepa con Queso Masmaí 5 und","p":3250,"s":5,"t":"carbo lacteo","g":"Arepas con queso x5","r":"arepa con queso","u":["arepa con queso","arepas con queso"]},
"arepayuca":{"n":"Arepa de Yuca Masmaí 4 und 240 g","p":4350,"s":4,"t":"carbo","g":"Arepas de yuca x4","r":"arepa de yuca","u":["arepa de yuca","arepas de yuca"]},
"panperro":{"n":"Pan Perro 6 und","p":3750,"s":6,"t":"gluten carbo","g":"Pan para perro caliente x6","r":"pan de perro","u":["pan de perro","panes de perro"]},
"huesito":{"n":"Huesito Carnudo de Cerdo Red Cut/Fazenda 500 g","p":5990,"s":500,"t":"carne cerdo","g":"Huesito de cerdo 500 g","r":"huesito de cerdo"},
"menud":{"n":"Menudencias de Pollo Brasset 500 g","p":3850,"s":500,"t":"carne pollo","g":"Menudencias de pollo 500 g","r":"menudencias de pollo"},
"pollomol":{"n":"Carne Molida de Pollo Brasset 500 g","p":5290,"s":500,"t":"carne pollo","g":"Carne molida de pollo 500 g","r":"carne molida de pollo"},
"basa":{"n":"Postas de Basa Captain Bay 400 g","p":7990,"s":400,"t":"pescado","g":"Postas de basa 400 g","r":"postas de basa"},
"mojarra":{"n":"Mojarras Enteras Captain Bay 1.000 g","p":17300,"s":1000,"t":"pescado","g":"Mojarra entera 1 kg","r":"mojarra"},
"asar":{"n":"Carne de Res para Asar Red Cut 500 g","p":19950,"s":500,"t":"carne res","g":"Carne de res para asar 500 g","r":"carne de res para asar"},
"costres":{"n":"Costilla Carnuda de Res Red Cut 500 g","p":11400,"s":500,"t":"carne res","g":"Costilla de res 500 g","r":"costilla de res"},
"chuleta":{"n":"Chuleta de Cerdo Red Cut/Fazenda 600 g","p":16150,"s":600,"t":"carne cerdo","g":"Chuleta de cerdo 600 g","r":"chuleta de cerdo"},
"hamb":{"n":"Hamburguesa de Res Red Cut x4 480 g","p":12450,"s":4,"t":"carne res gluten","g":"Hamburguesas de res x4","r":"hamburguesa de res","u":["hamburguesa","hamburguesas"]},
"churrasco":{"n":"Churrasco de Pollo Marinado Brasset 500 g","p":9990,"s":500,"t":"carne pollo","g":"Churrasco de pollo 500 g","r":"churrasco de pollo"},
"almendra":{"n":"Bebida de Almendra Almondee 1.000 ml","p":8250,"s":1000,"t":"","g":"Bebida de almendra 1 L","r":"bebida de almendra"},
"papacri":{"n":"Papa Criolla La Huerta 1.000 g","p":7600,"s":1000,"t":"carbo","g":"Papa criolla 1 kg","r":"papa criolla"},
"fresa":{"n":"Fresa La Huerta 250 g","p":4700,"s":250,"t":"","g":"Fresa 250 g","r":"fresas"},
"naranja":{"n":"Naranja La Huerta 2.000 g","p":6900,"s":2000,"t":"","g":"Naranja 2 kg","r":"naranja"}
},
/* Precios de Olímpica (olimpica.com, Barranquilla, 17 de diciembre de 2026).
   Carnes y verduras sueltas: precio por 500 g (la mitad del precio por kilo que aparece en el comentario de cada línea).
   Los productos de D1 que no aparecen aquí no se usan cuando la persona escoge Olímpica. */
"fechaO":"17 de diciembre de 2026",
"Olimpica":{
"pollo":{"n":"Pechuga de pollo fresca Olímpica 500 g","p":12600,"s":500},  /* 25.200 el kilo */
"tilapia":{"n":"Filete de tilapia Medalla de Oro 500 g","p":16990,"s":500},
"atun":{"n":"Atún Zenú lomo en agua 160 g","p":6112,"s":160},  /* oferta, antes 8.150 */
"huevo":{"n":"Huevos Acondesa tipo A x30","p":17490,"s":30},  /* 583 cada uno */
"leche":{"n":"Leche entera Colanta bolsa 1 L","p":4400,"s":1000},
"queso":{"n":"Queso mozzarella tajado Medalla de Oro 500 g","p":12790,"s":500},  /* 25.580 el kilo */
"arroz":{"n":"Arroz Diana 500 g","p":2150,"s":500},
"lenteja":{"n":"Lenteja Olímpica 500 g","p":1950,"s":500},
"papa":{"n":"Papa R12 sin lavar 1 kg","p":2500,"s":1000},
"tomate":{"n":"Tomate La Económica 500 g","p":3490,"s":500},  /* 6.980 el kilo */
"cebolla":{"n":"Cebolla cabezona roja 500 g","p":3725,"s":500},  /* 7.450 el kilo */
"platano":{"n":"Plátano verde 500 g","p":2700,"s":500},  /* 5.400 el kilo */
"banano":{"n":"Banano maduro (unidad)","p":450,"s":1},  /* 3.750 el kilo, unos 120 g cada uno */
"manzana":{"n":"Manzana importada Olímpica 500 g","p":4820,"s":500},  /* 9.640 el kilo */
"limon":{"n":"Limón Tahití 500 g","p":4550,"s":500},  /* 9.100 el kilo */
"salmon":{"n":"Salmón coho, 3 porciones, Medalla de Oro 450 g","p":34990,"s":450},
"camaron":{"n":"Camarón precocido Vitama 300 g","p":23373,"s":300},  /* oferta, antes 29.216 */
"pechugaf":{"n":"Filete de pechuga de pollo Mercapollo 500 g","p":14950,"s":500},  /* 29.900 el kilo */
"crema":{"n":"Crema de leche Alquería 180 g","p":4130,"s":180},  /* oferta, antes 5.900 */
"arandano":{"n":"Arándano La Giralda 125 g","p":7079,"s":125},  /* oferta, antes 8.600 */
"aceite":{"n":"Aceite Medalla de Oro mezcla 3 L","p":19490,"s":3000},
"sal":{"n":"Sal Refisal 1 kg","p":2990,"s":1000},
"jnaranja":{"n":"Jugo de naranja natural Colanta 500 ml","p":4900,"s":500},
"pulpa":{"n":"Mora congelada Hacienda La Giralda 500 g","p":9900,"s":2000},  /* rinde unos 2 litros */
"gaseosa":{"n":"Coca-Cola original 1,5 L","p":5352,"s":1500},  /* oferta, antes 6.690 */
"agua":{"n":"Agua de la casa","p":0,"s":5000},  /* no se compra */
"res":{"n":"Carne molida de res especial 500 g","p":15490,"s":500},  /* 30.980 el kilo */
"lomo":{"n":"Lomo de cerdo congelado 500 g","p":11790,"s":500},  /* 23.580 el kilo */
"muslo":{"n":"Entremuslo de pollo Bucanero 850 g","p":8490,"s":850},
"pasta":{"n":"Espagueti La Muñeca 1 kg","p":6300,"s":1000},
"frijol":{"n":"Fríjol cargamanto rojo Olímpica 500 g","p":5270,"s":500},  /* oferta, antes 6.200 */
"garbanzo":{"n":"Garbanzo Olímpica 500 g","p":2507,"s":500},  /* oferta, antes 2.950 */
"avena":{"n":"Avena en hojuelas Medalla de Oro 400 g","p":2250,"s":400},
"arepa":{"n":"Arepa blanca Medalla de Oro x10","p":3990,"s":10},
"pan":{"n":"Pan blanco tajado Bimbo 750 g","p":7890,"s":750},
"zanahoria":{"n":"Zanahoria 500 g","p":2450,"s":500},  /* 4.900 el kilo */
"brocoli":{"n":"Brócoli 500 g","p":6990,"s":500},  /* 13.980 el kilo */
"pimenton":{"n":"Pimentón rojo (unidad, unos 150 g)","p":1800,"s":150},  /* 11.980 el kilo */
"pepino":{"n":"Pepino cohombro (unidad, unos 250 g)","p":1600,"s":250},  /* 6.400 el kilo */
"aguacate":{"n":"Aguacate económico (unidad, unos 330 g)","p":7980,"s":330},
"mazorca":{"n":"Mazorca La Giralda (unidad, unos 300 g)","p":4710,"s":300},  /* 15.700 el kilo */
"champinon":{"n":"Champiñón tajado La Giralda 250 g","p":13200,"s":250},
"lechedl":{"n":"Leche deslactosada Alpina 1 L","p":8700,"s":1000},
"espinaca":{"n":"Espinaca baby La Giralda 250 g","p":13900,"s":250},
"lechuga":{"n":"Lechuga crespa hidropónica La Giralda 180 g","p":5750,"s":180},
"mango":{"n":"Mango Tommy (unidad, unos 350 g)","p":3820,"s":350},  /* 10.900 el kilo */
"uva":{"n":"Uva verde sin semilla 400 g","p":12000,"s":400},  /* 30.000 el kilo */
"papamini":{"n":"Papa criolla 500 g","p":6400,"s":500},  /* 12.800 el kilo */
"cerdopulpa":{"n":"Pulpa de cerdo 500 g","p":11700,"s":500},  /* 23.400 el kilo */
"chicharron":{"n":"Chicharrón de cerdo 500 g","p":13800,"s":500},  /* 27.600 el kilo */
"costilla":{"n":"Costilla de cerdo sin piel 500 g","p":12990,"s":500},  /* 25.980 el kilo */
"alitas":{"n":"Alitas de pollo frescas 500 g","p":7600,"s":500},  /* 15.200 el kilo */
"pollosurt":{"n":"Pollo entero Avicampo congelado 500 g","p":3945,"s":500},  /* 7.890 el kilo */
"salchicha":{"n":"Salchicha Cunit manguera 500 g","p":7650,"s":500},
"jamon":{"n":"Jamón de cerdo Olímpica 400 g","p":11690,"s":400},
"tocineta":{"n":"Tocineta Colanta seleccionada 135 g","p":11650,"s":135},
"campesino":{"n":"Queso campesino Colanta 250 g","p":9700,"s":250},
"mantequilla":{"n":"Mantequilla Colanta sin sal 125 g","p":8800,"s":125},
"harinamaiz":{"n":"Harina PAN de maíz blanco 1 kg","p":3600,"s":1000},
"panela":{"n":"Panela Medalla de Oro 980 g","p":7120,"s":980},  /* oferta, antes 8.900 */
"azucar":{"n":"Azúcar Manuelita 1 kg","p":5400,"s":1000},
"frijolz":{"n":"Fríjol zaragoza Olímpica 500 g","p":3357,"s":500},  /* oferta, antes 3.950 */
"caraota":{"n":"Fríjol caraota Olímpica 500 g","p":2847,"s":500},  /* oferta, antes 3.350 */
"granola":{"n":"Granola Toning Econopack 1 kg","p":16150,"s":1000},  /* oferta, antes 19.000 */
"chocolate":{"n":"Chocolate de mesa Medalla de Oro 500 g","p":7590,"s":500},
"arepachocolo":{"n":"Arepa de chócolo Sary x4","p":8900,"s":4},
"arepaqueso":{"n":"Arepa con queso Sary extradelgada x10","p":15886,"s":10},  /* oferta, antes 18.690 */
"arepayuca":{"n":"Arepa de yuca JoyFuds x5","p":17200,"s":5}
}
};
