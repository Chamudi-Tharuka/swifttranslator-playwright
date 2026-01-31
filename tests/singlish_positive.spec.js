import { test, expect } from '@playwright/test';

test('Pos_Fun_01', async ({ page }) => {

  // 1. Open SwiftTranslator
  await page.goto('https://www.swifttranslator.com/');

  // 2. Locate Singlish input textarea
  const singlishInput = page.locator(
    'textarea[placeholder="Input Your Singlish Text Here."]'
  );

  // 3. Input Singlish text
  await singlishInput.fill(`
  mama mee system eka Bhaavithaa karala baeluvaa.
  eeka hari leesi saha pahasu vidhiyata thiyenavaa.
  eka Bhaavithaa karathdhii apita godak kaalaya ithiri karaganna puluvan.
  me system eka visheeSha vidhihakata prayojanavath.
  `);
  
  // 4. Locate Sinhala output 
  const sinhalaOutput = page
    .locator('text=Sinhala')
    .locator('..')
    .locator('div.whitespace-pre-wrap');


  // 5. Expected Sinhala output and Wait until translation appears
  await expect(sinhalaOutput).toContainText(
    `
    මම මේ system එක භාවිතා කරල බැලුවා.
    ඒක හරි ලේසි සහ පහසු විදියට තියෙනවා.
    එක භාවිතා කරත්දී අපිට ගොඩක් කාලය ඉතිරි කරගන්න පුලුවන්.
    මෙ system එක විශේෂ විදිහකට ප්‍රයොජනවත්.
    `,
    { timeout: 10000 }
  );
});

//Test case 02
test('Pos_Fun_02', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');

  const singlishInput = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
  const singlishText ='api kaeema kanna yanavaa saha passee chithrapatayak balanavaa.';
  await singlishInput.fill(singlishText);
  const sinhalaOutput = page.locator('text=Sinhala').locator('..').locator('div.whitespace-pre-wrap');

  const expectedSinhala ='අපි කෑම කන්න යනවා සහ පස්සේ චිත්‍රපටයක් බලනවා.';
  await expect(sinhalaOutput).toContainText('අපි කෑම කන්න යනවා',{ timeout: 10000 });

  // Full accuracy validation
  await expect(sinhalaOutput).toHaveText(expectedSinhala);
});

//Test case 03
test('Pos_Fun_03', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');

  const singlishInput = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
  const singlishText = 'oyaa enavaa nam mama balan innavaa.';
  await singlishInput.fill(singlishText);

  const sinhalaOutput = page.locator('text=Sinhala').locator('..').locator('div.whitespace-pre-wrap');
  const expectedSinhalaText = 'ඔයා එනවා නම් මම බලන් ඉන්නවා.';

  await expect(sinhalaOutput).toContainText('ඔයා එනවා නම්',{ timeout: 10000 });
  await expect(sinhalaOutput).toHaveText(expectedSinhalaText);
});

//Test case 04
test('Pos_Fun_04', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  const singlishInput = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
  const singlishText = 'mama kivvee vahaama enna.';
  await singlishInput.fill(singlishText);

  const sinhalaOutput = page.locator('text=Sinhala').locator('..').locator('div.whitespace-pre-wrap');
  const expectedSinhala = 'මම කිව්වේ වහාම එන්න.';

  await expect(sinhalaOutput).toContainText('මම කිව්වේ',{ timeout: 10000 });
  await expect(sinhalaOutput).toHaveText(expectedSinhala);
});

//Test case 05
test('Pos_Fun_05', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  const singlishInput = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
  const singlishText = 'mama ehema karannee naehae.';
  await singlishInput.fill(singlishText);

  const sinhalaOutput = page.locator('text=Sinhala').locator('..').locator('div.whitespace-pre-wrap');
  const expectedSinhala = 'මම එහෙම කරන්නේ නැහැ.';

  await expect(sinhalaOutput).toContainText('මම එහෙම කරන්නේ',{ timeout: 10000 });
  await expect(sinhalaOutput).toHaveText(expectedSinhala);
});

//Test case 06
test('Pos_Fun_06', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  const singlishInput = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
  const singlishText ='karuNaakaralaa mata podi udhavvak karanna puluvandha?';
  await singlishInput.fill(singlishText);

  const sinhalaOutput = page.locator('text=Sinhala').locator('..').locator('div.whitespace-pre-wrap');
  const expectedSinhala ='කරුණාකරලා මට පොඩි උදව්වක් කරන්න පුලුවන්ද?';

  await expect(sinhalaOutput).toContainText('කරුණාකරලා මට පොඩි උදව්වක් ',{ timeout: 10000 });
  await expect(sinhalaOutput).toHaveText(expectedSinhala);
});


//Test case 07
test('Pos_Fun_07', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  const singlishInput = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
  const singlishText = 'ehema karapan avulak naee.';
  await singlishInput.fill(singlishText);

  const sinhalaOutput = page.locator('text=Sinhala').locator('..').locator('div.whitespace-pre-wrap');
  const expectedSinhala = 'එහෙම කරපන් අවුලක් නෑ.';

  await expect(sinhalaOutput).toContainText('එහෙම කරපන්',{ timeout: 10000 });
  await expect(sinhalaOutput).toHaveText(expectedSinhala);
});

//Test case 08
test('Pos_Fun_08', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  const singlishInput = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');

  const singlishText ='hari, hari, mata dhaen hoDHAtama hoDHAyi, baya venna epaa.';
  await singlishInput.fill(singlishText);

  const sinhalaOutput = page.locator('text=Sinhala').locator('..').locator('div.whitespace-pre-wrap');
  const expectedSinhala ='හරි, හරි, මට දැන් හොඳටම හොඳයි, බය වෙන්න එපා.';

  await expect(sinhalaOutput).toContainText('හරි, හරි',{ timeout: 10000 });
  await expect(sinhalaOutput).toHaveText(expectedSinhala);
});

//Test case 09
test('Pos_Fun_09', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  const singlishInput = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');

  const singlishText = 'Zoom meeting ekak thiyennee heta.';
  await singlishInput.fill(singlishText);

  const sinhalaOutput = page.locator('text=Sinhala').locator('..').locator('div.whitespace-pre-wrap');
  const expectedSinhala ='Zoom meeting එකක් තියෙන්නේ හෙට.';

  await expect(sinhalaOutput).toContainText('Zoom meeting',{ timeout: 10000 });
  await expect(sinhalaOutput).toHaveText(expectedSinhala);
});


//Test case 10
test('Pos_Fun_10', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  const singlishInput = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');

  const singlishText = 'mama adha enne naehae, namuth heta enna puLuvan';
  await singlishInput.fill(singlishText);

  const sinhalaOutput = page.locator('text=Sinhala').locator('..').locator('div.whitespace-pre-wrap');
  const expectedSinhala ='මම අද එන්නෙ නැහැ, නමුත් හෙට එන්න පුළුවන්';

  await expect(sinhalaOutput).toContainText('මම අද එන්නෙ නැහැ',{ timeout: 10000 });
  await expect(sinhalaOutput).toHaveText(expectedSinhala);
});


//Test case 11
test('Pos_Fun_11', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  const singlishInput = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');

  const singlishText = `
    Mama viBhaagaya ihalinma pass unaa,
    mata 'A' 5 yi, 'B' 3 yi, 'C' 1 yi
    dhaen mata monavaa hari genath dhenna
    Oyalaa porondhu vechcha vidhihatama
  `;

  await singlishInput.fill(singlishText);
  const sinhalaOutput = page.locator('text=Sinhala').locator('..').locator('div.whitespace-pre-wrap');

  const expectedSinhala = `
    මම විභාගය ඉහලින්ම pass උනා,
    මට 'A' 5 යි, 'B' 3 යි, 'C' 1 යි
    දැන් මට මොනවා හරි ගෙනත් දෙන්න
    ඔයලා පොරොන්දු වෙච්ච විදිහටම
  `.trim();

  await expect(sinhalaOutput).toContainText('මම විභාගය ඉහලින්ම pass උනා',{ timeout: 10000 });
  await expect(sinhalaOutput).toHaveText(expectedSinhala);
});


//Test case 12
test('Pos_Fun_12', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  const singlishInput = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
  const singlishText ='mama heta aluth project ekak patan gannavaa, mata oyage udhavu anivaarenma oona eeka complete kara ganna.';
  await singlishInput.fill(singlishText);

  const sinhalaOutput = page.locator('text=Sinhala').locator('..').locator('div.whitespace-pre-wrap');
  const expectedSinhala ='මම හෙට අලුත් project එකක් පටන් ගන්නවා, මට ඔයගෙ උදවු අනිවාරෙන්ම ඕන ඒක complete කර ගන්න.';

  await expect(sinhalaOutput).toContainText('මම හෙට අලුත් project එකක්',{ timeout: 10000 });
  await expect(sinhalaOutput).toHaveText(expectedSinhala);
});


//Test case 13
test('Pos_Fun_13', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');

  const singlishInput = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
  const singlishText = `
  api heta udhee vaedata giyoth, passee aevillaa mee kaeema kanavaa.
  ehema unoth  raee chithrapatayak balanna puluvan,  passe api nidhaagamu.
  4 ta vagee aehaeremu aayith
  `;

  await singlishInput.fill(singlishText);
  const sinhalaOutput = page.locator('text=Sinhala').locator('..').locator('div.whitespace-pre-wrap');

  const expectedSinhala = `අපි හෙට උදේ වැඩට ගියොත්, පස්සේ ඇවිල්ලා මේ කෑම කනවා.
  එහෙම උනොත්  රෑ චිත්‍රපටයක් බලන්න පුලුවන්,  පස්සෙ අපි නිදාගමු.
  4 ට වගේ ඇහැරෙමු ආයිත්`;

  await expect(sinhalaOutput).toContainText('අපි හෙට උදේ වැඩට ගියොත්',{ timeout: 10000 });
  await expect(sinhalaOutput).toHaveText(expectedSinhala);
});


//Test case 14
test('Pos_Fun_14', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  const singlishInput = page.locator(
    'textarea[placeholder="Input Your Singlish Text Here."]'
  );
  const singlishText = `
  oyaa adha mee vaeda tika kaloth heta dhavasa oyaata stress adu veevii, 
  eeka nisaa karuNaakaralaa mama kiyana vidhihata 
  mee vaeda tika karanna,
  maava naraka manussayek kara ganne naethuva, 
  mama mee bohooma hodhiin kiyanne
  `;
  await singlishInput.fill(singlishText);
  const sinhalaOutput = page.locator('text=Sinhala').locator('..').locator('div.whitespace-pre-wrap');
  const expectedSinhala = `ඔයා අද මේ වැඩ ටික කලොත් හෙට දවස ඔයාට stress අඩු වේවී, 
  ඒක නිසා කරුණාකරලා මම කියන විදිහට 
  මේ වැඩ ටික කරන්න,
  මාව නරක මනුස්සයෙක් කර ගන්නෙ නැතුව, 
  මම මේ බොහෝම හොදීන් කියන්නෙ`;
  await expect(sinhalaOutput).toContainText(
    'ඔයා අද මේ වැඩ ටික කලොත්',
    { timeout: 10000 }
  );
  await expect(sinhalaOutput).toHaveText(expectedSinhala);
});

//Test case 15
test('Pos_Fun_15', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  const singlishInput = page.locator(
    'textarea[placeholder="Input Your Singlish Text Here."]'
  );
  const singlishText =
    'mee mona mala hisaradhayakdha mee, mata nidhahasee inna dhenna.';
  await singlishInput.fill(singlishText);
  const sinhalaOutput = page.locator('text=Sinhala').locator('..').locator('div.whitespace-pre-wrap');
  const expectedSinhala = 'මේ මොන මල හිසරදයක්ද මේ, මට නිදහසේ ඉන්න දෙන්න.';
  await expect(sinhalaOutput).toContainText('මේ මොන මල හිසරදයක්ද මේ',{ timeout: 10000 });
  await expect(sinhalaOutput).toHaveText(expectedSinhala);
});


//Test case 16
test('Pos_Fun_16', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  const singlishInput = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
  const singlishText ='Api yanakota "Malshaanuyi, Osurayi, Bhaashithayi, kamani" ekkagena yamu.';
  await singlishInput.fill(singlishText);
  const sinhalaOutput = page.locator('text=Sinhala').locator('..').locator('div.whitespace-pre-wrap');
  const expectedSinhala ='අපි යනකොට "මල්ශානුයි, ඔසුරයි, භාශිතයි, කමනි" එක්කගෙන යමු.';
  await expect(sinhalaOutput).toContainText('අපි යනකොට',{ timeout: 10000 });
  await expect(sinhalaOutput).toHaveText(expectedSinhala);
});

//Test case 17
test('Pos_Fun_17', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  const singlishInput = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
  const singlishText ='Maa adha havasa 5 ta nivahanin pita vannemi piyaaNani !';
  await singlishInput.fill(singlishText);
  const sinhalaOutput = page.locator('text=Sinhala').locator('..').locator('div.whitespace-pre-wrap');
  const expectedSinhala ='මා අද හවස 5 ට නිවහනින් පිට වන්නෙමි පියාණනි !';
  await expect(sinhalaOutput).toContainText('මා අද හවස',{ timeout: 10000 });
  await expect(sinhalaOutput).toHaveText(expectedSinhala);
});


//Test case 18
test('Pos_Fun_18', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  const singlishInput = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
  const singlishText = `
  Obathumaa kiyapu aakarayatama mama ee dheeval kalaa,
  eeth balanna anthimeeta mata vechcha dhee,
  magee okkooma mahansiya vathuree giyaa,
  mata dhaen oona nidhahasee inna, kaath ekka vath kathaa karanna puluvan maanasikathvayaka nemee mama inne.
  `;
  await singlishInput.fill(singlishText);
  const sinhalaOutput = page.locator('text=Sinhala').locator('..').locator('div.whitespace-pre-wrap');
  const expectedSinhalaText = `
  ඔබතුමා කියපු ආකරයටම මම ඒ දේවල් කලා,
  ඒත් බලන්න අන්තිමේට මට වෙච්ච දේ,
  මගේ ඔක්කෝම මහන්සිය වතුරේ ගියා,
  මට දැන් ඕන නිදහසේ ඉන්න, කාත් එක්ක වත් කතා කරන්න පුලුවන් මානසිකත්වයක නෙමේ මම ඉන්නේ.
  `.trim();
  await expect(sinhalaOutput).toContainText('ඔබතුමා කියපු ආකරයටම',{ timeout: 10000 });
  await expect(sinhalaOutput).toHaveText(expectedSinhalaText);
});


//Test case 19
test('Pos_Fun_19', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  const singlishInput = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
  const singlishText = `
  Api balamu monaa hari,
  dheyak karanna , oyaa pasu bahinna epaa puthaa !
  `;
  await singlishInput.fill(singlishText);
  const sinhalaOutput = page.locator('text=Sinhala').locator('..').locator('div.whitespace-pre-wrap');

  const expectedSinhalaText = `
  අපි බලමු මොනා හරි,
  දෙයක් කරන්න , ඔයා පසු බහින්න එපා පුතා !
  `.trim();
  await expect(sinhalaOutput).toContainText('අපි බලමු මොනා හරි',{ timeout: 10000 });
  await expect(sinhalaOutput).toHaveText(expectedSinhalaText);
});


//Test case 20
test('Pos_Fun_20', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  const singlishInput = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
  const singlishText = 'mata zoo ekata yanna ooni, ali balanna.';
  await singlishInput.fill(singlishText);
  const sinhalaOutput = page.locator('text=Sinhala').locator('..').locator('div.whitespace-pre-wrap');
  const expectedSinhalaText = 'මට zoo එකට යන්න ඕනි, අලි බලන්න.';
  await expect(sinhalaOutput).toContainText('මට zoo එකට යන්න ඕනි',{ timeout: 10000 });
  await expect(sinhalaOutput).toHaveText(expectedSinhalaText);
});


//Test case 21
test('Pos_Fun_21', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  const singlishInput = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
  const singlishText ='Api methana iDHAn dhekata bedhilaa yamu, mokadha oyaalagee idea eka ee gaena?';
  await singlishInput.fill(singlishText);
  const sinhalaOutput = page.locator('text=Sinhala').locator('..').locator('div.whitespace-pre-wrap');
  const expectedSinhalaText ='අපි මෙතන ඉඳන් දෙකට බෙදිලා යමු, මොකද ඔයාලගේ idea එක ඒ ගැන?';
  await expect(sinhalaOutput).toContainText('අපි මෙතන ඉඳන් දෙකට බෙදිලා යමු',{ timeout: 10000 });
  await expect(sinhalaOutput).toHaveText(expectedSinhalaText);
});

//Test case 22
test('Pos_Fun_22', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  const singlishInput = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
  const singlishText = `
  oya Lamayata eka saerayak kivvahama theerennee naethdha ? 
  biirekdha ? meeka "vishaala karadharayak unaanee "
  `;
  await singlishInput.fill(singlishText);
  const sinhalaOutput = page.locator('text=Sinhala').locator('..').locator('div.whitespace-pre-wrap');
  const expectedSinhalaText = `
  ඔය ළමයට එක සැරයක් කිව්වහම තේරෙන්නේ නැත්ද ? 
  බීරෙක්ද ? මේක "විශාල කරදරයක් උනානේ "
  `.trim();
  await expect(sinhalaOutput).toContainText('ඔය ළමයට එක සැරයක් කිව්වහම',{ timeout: 10000 });
  await expect(sinhalaOutput).toHaveText(expectedSinhalaText);
});

//Test case 23
test('Pos_Fun_23', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  const singlishInput = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
  const singlishText ='Mama dhaen yanavaa gedhara, heta yanavaa campus, anidhdhaa yanavaa koLaBA';
  await singlishInput.fill(singlishText);
  const sinhalaOutput = page.locator('text=Sinhala').locator('..').locator('div.whitespace-pre-wrap');
  const expectedSinhalaText ='මම දැන් යනවා ගෙදර, හෙට යනවා campus, අනිද්දා යනවා කොළඹ';
  await expect(sinhalaOutput).toContainText('මම දැන් යනවා ගෙදර',{ timeout: 10000 });
  await expect(sinhalaOutput).toHaveText(expectedSinhalaText);
});


//Test case 24
test('Pos_Fun_24', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  const singlishInput = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
  const singlishText ='karana kiyana haemadheema saarThaka vena subama suba anaagathayak veevaa !';
  await singlishInput.fill(singlishText);
  const sinhalaOutput = page.locator('text=Sinhala').locator('..').locator('div.whitespace-pre-wrap');
  const expectedSinhalaText ='කරන කියන හැමදේම සාර්ථක වෙන සුබම සුබ අනාගතයක් වේවා !';
  await expect(sinhalaOutput).toContainText('කරන කියන හමදේම',{ timeout: 10000 });
  await expect(sinhalaOutput).toHaveText(expectedSinhalaText);
});


//Clear Button Clears Input And Output
test('UI_Pos_01', async ({ page }) => {

  // 1. Navigate to application
  await page.goto('https://www.swifttranslator.com/');

  // 2. Locate Singlish input textarea
  const singlishInput = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');

  // 3. Enter Singlish text
  await singlishInput.fill('aethi yantham ivarayi meeka.');

  // 4. Locate Sinhala output area
  const sinhalaOutput = page.locator('text=Sinhala') .locator('..') .locator('div.whitespace-pre-wrap');

  // 5. Wait until output is generated
  await expect(sinhalaOutput).not.toHaveText('', { timeout: 10000 });

  // 6. Locate Clear button
  const clearButton = page.locator('button:has-text("Clear")');

  // 7. Click Clear button
  await clearButton.click();

  // 8. Validate Singlish input is cleared
  await expect(singlishInput).toHaveValue('');

  // 9. Validate Sinhala output is cleared
  await expect(sinhalaOutput).toHaveText('');
});


//Negative test cases
test('Neg_Fun_01', async ({ page }) => {

  // 1. Navigate to SwiftTranslator
  await page.goto('https://www.swifttranslator.com/');

  // 2. Locate Singlish input textarea
  const singlishInput = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');

  // 3. Enter highly misspelled Singlish input
  const messyInput = 'mama geddhra naehae, eka nisa enna epa boruwata';
  await singlishInput.fill(messyInput);

  // 4. Locate Sinhala output (DIV)
  const sinhalaOutput = page.locator('text=Sinhala').locator('..').locator('div.whitespace-pre-wrap');

  // 5. Correct Sinhala translation (what SHOULD ideally happen)
  const correctSinhala = 'මම ගෙදර නැහැ, ඒක නිසා එන්න එපා බොරුවට';

  // 6. NEGATIVE assertion: system should FAIL to match correct output
  await expect(sinhalaOutput).toHaveText(correctSinhala,{ timeout: 10000 });
});


test('Neg_Fun_02', async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/');
    const singlishInput = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
    
    const messyInput = 'mama dan oyaata kiyanna yanne, me wena deval mata hithaganna baa kiyala .';
    await singlishInput.fill(messyInput);
  
    const sinhalaOutput = page.locator('text=Sinhala').locator('..').locator('div.whitespace-pre-wrap');
    const correctSinhala = 'මම දැන් ඔයාට කියන්න යන්නෙ, මේ වෙන දේවල් මට හිතාගන්න බෑ කියලා .';
  
    await expect(sinhalaOutput).toHaveText(correctSinhala,{ timeout: 10000 });
});


test('Neg_Fun_03', async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/');
    const singlishInput = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
  
    const messyInput = 'me mokadda ane me une ?, hithuwewath nathi deyak.';
    await singlishInput.fill(messyInput);

    const sinhalaOutput = page.locator('text=Sinhala').locator('..').locator('div.whitespace-pre-wrap');
    const correctSinhala = 'මම දැන් ඔයාට කියන්න යන්නෙ, මේ වෙන දේවල් මට හිතාගන්න බෑ කියලා .';
  
    await expect(sinhalaOutput).toHaveText(correctSinhala,{ timeout: 10000 });
});


test('Neg_Fun_04', async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/');
    const singlishInput = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
  
    const messyInput = `mama ethanata enne naththan "You can go machan" 
    nikan oyage welawai mage welawai dekama 
    waste wenawane balan idala,
    ekai case eka `;
    await singlishInput.fill(messyInput);
  
    const sinhalaOutput = page.locator('text=Sinhala').locator('..').locator('div.whitespace-pre-wrap');
    const correctSinhala = `මම එතනට එන්නේ නැත්තන් "You can go මචන්" 
    නිකන් ඔයගේ වෙලාවයි මගේ වෙලාවයි දෙකම 
    waste වෙනවනේ බලන් ඉඳලා,
    එකයි case එක `;
  
    await expect(sinhalaOutput).toHaveText(correctSinhala,{ timeout: 10000 });
});


test('Neg_Fun_05', async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/');
    const singlishInput = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
  
    const messyInput = 'Api February 2 wenida enakota rupiyal 3000 k genna onada, academic wada walata ? ';
    await singlishInput.fill(messyInput);

    const sinhalaOutput = page.locator('text=Sinhala').locator('..').locator('div.whitespace-pre-wrap');
    const correctSinhala = 'අපි February 2 වෙනිදා එනකොට රුපියල් 3000 ක් ගේන්න ඕනද, academic වැඩ වලට ? ';
  
    await expect(sinhalaOutput).toHaveText(correctSinhala,{ timeout: 10000 });
});


test('Neg_Fun_06', async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/');
    const singlishInput = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
  
    const messyInput = `mama ada me assignment eka karanna baluwe, 
    Ethkota meka heta submit kalla, 
    Apita anidda trip eka giya hakine.`;
    await singlishInput.fill(messyInput);

    const sinhalaOutput = page.locator('text=Sinhala').locator('..').locator('div.whitespace-pre-wrap');
    const correctSinhala = `මම අද මේ assignment එක කරන්න බැලුවේ, 
    එතකොට මේක හෙට submit කල්ලා, 
    අපිට අනිද්දා trip එක ගිය හැකිනේ.`;
  
    await expect(sinhalaOutput).toHaveText(correctSinhala,{ timeout: 10000 });
});


test('Neg_Fun_07', async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/');
    const singlishInput = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
  
    const messyInput = 'mata baha baba mama bala kaloth mama oyava divorce karanawa.';
    await singlishInput.fill(messyInput);

    const sinhalaOutput = page.locator('text=Sinhala').locator('..').locator('div.whitespace-pre-wrap');
    const correctSinhala = 'මට බැහැ බබා, මට බල කලොත් මම ඔයාව divorce කරනවා.';
  
    await expect(sinhalaOutput).toHaveText(correctSinhala,{ timeout: 10000 });
});


test('Neg_Fun_08', async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/');
    const singlishInput = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
  
    const messyInput = 'Ane karunakaralaa me prashnaya wisadala denna.';
    await singlishInput.fill(messyInput);

    const sinhalaOutput = page.locator('text=Sinhala').locator('..').locator('div.whitespace-pre-wrap');
    const correctSinhala = 'අනේ කරුණාකරලා මේ ප්‍රශ්නය විසඳලා දෙන්න.';
  
    await expect(sinhalaOutput).toHaveText(correctSinhala,{ timeout: 10000 });
});


test('Neg_Fun_09', async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/');
    const singlishInput = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
  
    const messyInput = 'Pissu yakek ban mu nam, thawa podden marenawa dapu damillata. ';
    await singlishInput.fill(messyInput);

    const sinhalaOutput = page.locator('text=Sinhala').locator('..').locator('div.whitespace-pre-wrap');
    const correctSinhala = 'පිස්සු යකෙක් බන් මූ නම්, තව පොඩ්ඩෙන් මැරෙනවා දාපු දැමිල්ලට.';
  
    await expect(sinhalaOutput).toHaveText(correctSinhala,{ timeout: 10000 });
});


test('Neg_Fun_10', async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/');
    const singlishInput = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
  
    const messyInput = `mama dan harima busy, 
    dawal 2 n passe thama mata free time ekak hambenne, 
    ethakan mata oyawa contact kara ganna wenne na baba, 
    matath oya nathuwa harima palui mona karannada ?`;
    await singlishInput.fill(messyInput);

    const sinhalaOutput = page.locator('text=Sinhala').locator('..').locator('div.whitespace-pre-wrap');
    const correctSinhala = `මම දැන් හරිම busy, 
    දවල් 2 n පස්සෙ තමා මට free time එකක් හම්බෙන්නේ, 
    එතකන් මට ඔයාව contact කර ගන්න වෙන්නේ නෑ බබා, 
    මටත් ඔයා නැතුව හරිම පාලුයි මොනා කරන්නද ?`;
  
    await expect(sinhalaOutput).toHaveText(correctSinhala,{ timeout: 10000 });
});