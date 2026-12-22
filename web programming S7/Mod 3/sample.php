<!DOCTYPE html>
<html>
    <head>
        <title>FORM</title>
    </head>
    <body>
        <h2>FORM WITH NAMES</h2>
        <br>
        <form action="" method="post">
            Number:
            <input type="number" name="num" required>
            <br>
            <input type="submit" name="submit" value="check odd or even">
        </form>
        <?php
            if(isset($_POST['num'])){
                $num = (int) $_POST['num'];
                $res = $num % 2 == 0 ? "EVEN":"ODD";
                echo "THe number is ". $res;
            }
            else{
                echo "enter number";
            }
        ?>
    </body>
</html>