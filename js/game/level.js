import Game from "../engine/game.js"
import Confiner from "../engine/confiner.js"
import Player from "./player.js"
import Platform from "./platform.js"
import Enemy from "./enemy.js"
import Collectible from "./collectible.js"
import HealthBar from "./healthBar.js"
import PlayerUI from "./PlayerUI.js"
import {Images} from "../engine/resources.js"
import Button from "./Button.js";
import Checkpoint from "./Checkpoint.js";
import Background from "./Background.js";

class Level extends Game
{
    constructor(canvas)
    {
        super(canvas);
          let canvasHeight = this.canvas.height;
          let bg = new Background(400, 400, this.canvas.width, this.canvas.height, Images.background);
          this.addGameObject(bg);
      
        this.player = new Player(10, 60, Images.player, canvasHeight);
        this.camera.target = this.player;
        this.camera.confiner= new Confiner(0, 0, 4000, canvasHeight);
        
        let platforms = [
            new Platform(0, canvasHeight-40, 400, 32, 'green', Images.tile),
            new Platform(400, canvasHeight-150, 210, 32, 'green', Images.tile),
            new Platform(780, canvasHeight-170, 200, 32, 'green', Images.tile),
            new Platform(950, canvasHeight-60, 500, 32, 'green', Images.tile),
            new Platform(1100, canvasHeight-300, 200, 32, 'green', Images.tile),
            new Platform(950, canvasHeight-450, 200, 32, 'green', Images.tile),
            new Platform(1200, canvasHeight-550, 100, 32, 'green', Images.tile),
            new Platform(1400, canvasHeight-300, 200, 32, 'green', Images.tile),
            new Platform(1500, canvasHeight-80, 300, 32, 'green', Images.tile),
            new Platform(1900, canvasHeight-150, 100, 32, 'green', Images.tile),
            new Platform(2100, canvasHeight-220, 100, 32, 'green', Images.tile),
            new Platform(2300, canvasHeight-320, 100, 32, 'green', Images.tile),
            new Platform(2500, canvasHeight-320, 800, 32, 'green', Images.tile),
            new Platform(3350, canvasHeight-440, 100, 32, 'green', Images.tile),
            new Platform(3000, canvasHeight-550, 200, 32, 'green', Images.tile)
        ];
        
        for(const p of platforms)
        {
            this.addGameObject(p);
        }
        
        let collectibles = [
            new Collectible(300, this.canvas.height-70, 30,30, 'green', Images.collectible),
            new Collectible(1120, this.canvas.height-330, 30,30, 'green', Images.collectible),
            new Collectible(1600, this.canvas.height-110, 30,30, 'green', Images.collectible),
            new Collectible(1250, this.canvas.height-580, 30,30, 'green', Images.collectible),
            new Collectible(2150, this.canvas.height-250, 30,30, 'green', Images.collectible),
            new Collectible(3100, this.canvas.height-620, 80,80, 'green', Images.collectible)
        ];
        for(const c of collectibles)
        {
          
            this.addGameObject(c);
        }
        
         let checkpoints = [
            new Checkpoint(1150, this.canvas.height-360, 50,60, 'gold', Images.checkpoint),
            new Checkpoint(2350, this.canvas.height-370, 50,60, 'gold', Images.checkpoint)
        ];
        for(const c of checkpoints)
        {
          
            this.addGameObject(c);
        }
        
        let enemies = [
            new Enemy(800, canvasHeight-170, 50, 60, 'red', Images.enemy, 100),
            new Enemy(1200, canvasHeight-60, 50, 60, 'red', Images.enemy, 100),
            new Enemy(2800, canvasHeight-320, 110, 110, 'red', Images.enemy, 100)
            
            
        ];
         for(const e of enemies)
        {
          
            this.addGameObject(e);
           
            e.healthBar = new HealthBar(0, -15, 35, 10, e.health, e, 'red');
            this.addGameObject(e.healthBar);
            
       
        }
        let playerHealthBar = new HealthBar(10,10, 250, 20, 100,this.camera, 'green');
        this.addGameObject(playerHealthBar);
        this.player.setHealthBar(playerHealthBar);
        this.addGameObject(this.player);
        this.player.start();
        this.playerUI = new PlayerUI(this.canvas.width-100,10);
        this.addGameObject(this.playerUI);
        this.addGameObject(new Button(this.canvas.width/2-50, 10, 100, 30,'red', "Pause"));
    }
}

export default Level