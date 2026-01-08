import GameSavingLoader from '../js/GameSavingLoader';
import read from '../js/reader';

// Мокаем модуль reader
jest.mock('../js/reader');

beforeEach(() => {
    jest.resetAllMocks();
});

test('should load and parse data correctly', async () => {
    // 1. Готовим данные, которые якобы вернул reader
    const data = '{"id":9,"created":1546300800,"userInfo":{"id":1,"name":"Hitman","level":10,"points":2000}}';

    // Создаем буфер (копируем логику создания буфера из задания для теста)
    const buffer = new ArrayBuffer(data.length * 2);
    const bufferView = new Uint16Array(buffer);
    for (let i = 0; i < data.length; i += 1) {
        bufferView[i] = data.charCodeAt(i);
    }

    // 2. Говорим моку: "когда тебя вызовут, верни этот буфер успешно"
    read.mockResolvedValue(buffer);

    // 3. Вызываем тестируемый метод
    const result = await GameSavingLoader.load();

    // 4. Ожидаемый результат
    const expected = {
        id: 9,
        created: 1546300800,
        userInfo: {
            id: 1,
            name: 'Hitman',
            level: 10,
            points: 2000,
        },
    };

    expect(result).toEqual(expected);
});

test('should handle errors', async () => {
    // Говорим моку: "верни ошибку"
    read.mockRejectedValue(new Error('Async error'));

    // Ожидаем, что вызов метода выбросит ошибку
    await expect(GameSavingLoader.load()).rejects.toThrow('Async error');
});