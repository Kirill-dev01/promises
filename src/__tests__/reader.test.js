import read from '../js/reader';

test('reader should read data', async () => {
    const data = await read();
    expect(data).toBeInstanceOf(ArrayBuffer);
});