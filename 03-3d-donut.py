import math
import time
import os

def run_3d_donut():
    A, B = 0, 0
     
    width, height = 80, 24
     
    luminance_chars = ".,-~:;=!*#$@"

     
    os.system('cls' if os.name == 'nt' else 'clear')
    print("\x1b[?25l", end="")

    try:
        while True:
            z_buffer = [0] * (width * height)
            screen = [' '] * (width * height)

            cosA, sinA = math.cos(A), math.sin(A)
            cosB, sinB = math.cos(B), math.sin(B)

             
            for theta_deg in range(0, 628, 7):
                theta = theta_deg / 100.0
                cos_theta, sin_theta = math.cos(theta), math.sin(theta)

                for phi_deg in range(0, 628, 2):
                    phi = phi_deg / 100.0
                    cos_phi, sin_phi = math.cos(phi), math.sin(phi)

                     
                    circle_x = 2 + cos_theta
                    circle_y = sin_theta

                    x = circle_x * (cosB * cos_phi + sinA * sinB * sin_phi) - circle_y * cosA * sinB
                    y = circle_x * (sinB * cos_phi - sinA * cosB * sin_phi) + circle_y * cosA * cosB
                    z = 5 + cosA * circle_x * sin_phi + circle_y * sinA
                    ooz = 1 / z  # One over Z (Perspective projection)

                     
                    xp = int(width / 2 + 30 * ooz * x)
                    yp = int(height / 2 - 15 * ooz * y)

                     
                    L = (cos_phi * cos_theta * sinB - cosA * cos_theta * sin_phi -
                         sinA * sin_theta + cosB * (cosA * sin_theta - cos_theta * sinA * sin_phi))

                    if L > 0:
                        idx = xp + width * yp
                        if 0 <= xp < width and 0 <= yp < height and ooz > z_buffer[idx]:
                            z_buffer[idx] = ooz
                            luminance_index = int(L * 8)
                            screen[idx] = luminance_chars[min(luminance_index, len(luminance_chars) - 1)]

            
            output = ["\x1b[H"]
            for i in range(0, width * height, width):
                output.append("".join(screen[i:i + width]))
            print("\n".join(output), end="")

            A += 0.07
            B += 0.03
            time.sleep(0.02)

    except KeyboardInterrupt:
        
        print("\x1b[?25h")
        print("\nAnimation Stopped.")

if __name__ == "__main__":
    run_3d_donut()