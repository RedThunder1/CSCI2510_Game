class Rectangle extends Component {

    points = [];

    color = 'black'

    draw(ctx) {

        ctx.beginPath();

        for (let point of this.points) {
            console.log(point)
            ctx.lineTo(point.x, point.y);
        }

        ctx.fillStyle = this.color;
        ctx.fill();

    }

}