class Shape {
    constructor(type) {
        this.type = type;
    }

    getType() {
        return this.type;
    }

    getArea() {
        throw new Error('Метод getArea() должен быть реализован в подклассе');
    }
}

class Circle extends Shape {
    constructor(radius) {
        super('Круг');
        this.radius = radius;
    }

    getArea() {
        return Math.PI * this.radius ** 2;
    }
}

class Rectangle extends Shape {
    constructor(width, height) {
        super('Прямоугольник');
        this.width = width;
        this.height = height;
    }

    getArea() {
        return this.width * this.height;
    }
}

class Triangle extends Shape {
    constructor(base, height) {
        super('Треугольник');
        this.base = base;
        this.height = height;
    }

    getArea() {
        return 0.5 * this.base * this.height;
    }
}

const shapes = [
    new Circle(5),
    new Rectangle(4, 6),
    new Triangle(3, 8),
    new Circle(9),
    new Triangle(7, 3),
    new Rectangle(2, 5),
];

for (const shape of shapes) {
    const type = shape.getType();
    const area = shape.getArea().toFixed(2);
    console.log(`Фигура: ${type}, Площадь: ${area}`);
}

module.exports = {
    Shape,
    Circle,
    Rectangle,
    Triangle,
};
